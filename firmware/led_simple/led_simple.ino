#include <avr/eeprom.h>

#define LED_PIN    0
#define TOUCH_PIN  1

#define EEPROM_BRIGHTNESS 0

static const uint32_t TIMER_DURATION = 1800000UL;
static const uint32_t FADE_DURATION  =   60000UL;
static const uint16_t HINT_MS        =     500;
static const uint16_t TAP_MAX_MS     =     500;
static const uint16_t TAP_WAIT_MS    =     600;
static const uint16_t HOLD_START_MS  =     600;
static const uint16_t DIM_STEP_MS    =      15;
static const uint8_t  DIM_STEP       =       2;
static const uint8_t  BRIGHTNESS_MIN =      25;  // 10% floor
static const uint8_t  BRIGHTNESS_MAX =     255;
static const uint16_t EEPROM_SAVE_MS =    3000;

// Breathing: 35% slower — ~8 second cycle
static const uint16_t BREATHE_HALF    = 405;
static const uint8_t  BREATHE_STEP_MS =  10;

// ════════════════════════════════════════════════════════════════════════
//  STATE
// ════════════════════════════════════════════════════════════════════════
bool     ledOn       = false;
uint8_t  brightness  = 255;
bool     dimUp       = true;
bool     breatheMode = false;
bool     candleMode  = false;

// Breathing
uint16_t breathePhase    = 0;
uint8_t  breatheVal      = 255;
uint32_t lastBreatheTime = 0;

// Candle — three-layer flicker for realistic large panel feel
uint8_t  candleBase      = 220;  // slow drifting base brightness
int8_t   candleDrift     = 0;    // direction of base drift
uint8_t  candleOut       = 220;  // current output
bool     candleGusting   = false;// true during a sudden dip
uint8_t  candleGustTarget= 0;    // brightness target during gust
uint32_t lastCandleTime  = 0;    // last candle update
uint32_t candleInterval  = 60;   // ms between candle steps
uint32_t nextGust        = 0;    // millis when next gust fires

// Fade-out
bool     fadingOut           = false;
uint8_t  fadeStartBrightness = 255;

// Timer
bool     timerActive = false;
uint32_t timerStart  = 0;
bool     hint50done  = false;
bool     hint25done  = false;
bool     hinting     = false;
uint32_t hintStart   = 0;

// Touch
bool     lastTouch   = false;
bool     touching    = false;
uint32_t touchStart  = 0;
bool     holdActive  = false;
uint32_t lastDimTime = 0;

// Tap
uint8_t  tapCount    = 0;
uint32_t lastTapTime = 0;

// EEPROM
bool     eepromPending  = false;
uint32_t eepromSaveTime = 0;

// ════════════════════════════════════════════════════════════════════════
//  HELPERS
// ════════════════════════════════════════════════════════════════════════
void applyOutput(uint8_t val) {
  if (val == 0)                  digitalWrite(LED_PIN, LOW);
  else if (val >= BRIGHTNESS_MAX) digitalWrite(LED_PIN, HIGH);
  else                            analogWrite(LED_PIN, val);
}

// Blink — fixed gap so both blinks are always clearly visible
// Uses 400ms on, 150ms gap — short gap avoids confusion with LED being off
void blinkLED(uint8_t count, uint16_t onMs, uint16_t offMs) {
  // Brief settle so boost is fully awake before first blink
  delay(80);
  for (uint8_t i = 0; i < count; i++) {
    digitalWrite(LED_PIN, HIGH);
    delay(onMs);
    digitalWrite(LED_PIN, LOW);
    if (i < count - 1) delay(offMs);
  }
  // Small gap after last blink before restoring — makes end clear
  delay(150);
  applyOutput(ledOn ? brightness : 0);
}

// Simple pseudo-random using timer
uint8_t pseudoRand(uint32_t now) {
  return (uint8_t)((now ^ (now >> 4) ^ (now >> 8)) & 0xFF);
}

// ── Breathing ─────────────────────────────────────────────────────────
void updateBreathing(uint32_t now) {
  if ((now - lastBreatheTime) < BREATHE_STEP_MS) return;
  lastBreatheTime = now;

  breathePhase++;
  if (breathePhase >= (uint16_t)(BREATHE_HALF * 2)) breathePhase = 0;

  uint16_t top = (uint16_t)brightness;
  uint16_t fl  = max(10U, (uint16_t)brightness * 20U / 100U); // 20% floor
  if (top < fl) top = fl;
  uint16_t rng = top - fl;

  uint16_t raw;
  if (breathePhase < BREATHE_HALF) {
    // Cast to uint32_t before multiply — rng*phase overflows uint16_t on AVR
    raw = fl + (uint16_t)((uint32_t)rng * breathePhase / BREATHE_HALF);
  } else {
    uint16_t fall = breathePhase - BREATHE_HALF;
    raw = top - (uint16_t)((uint32_t)rng * fall / BREATHE_HALF);
  }

  if (raw < 10U)   raw = 10U;
  if (raw > 255U)  raw = 255U;
  breatheVal = (uint8_t)raw;
}

// ── Candle flicker ────────────────────────────────────────────────────
// Dramatic three-layer flicker for large LED panels:
// 1. Wide slow drift  45–95% — big surface swings feel natural
// 2. Hard gusts       15–30% — flame nearly goes out, slow recovery
// 3. Heavy flutter    ±15%   — constant surface shimmer
void updateCandle(uint32_t now) {
  if ((now - lastCandleTime) < candleInterval) return;
  lastCandleTime = now;

  uint8_t  r     = pseudoRand(now);
  uint8_t  top   = brightness;
  uint8_t  floor = (uint8_t)((uint16_t)brightness * 15U / 100U); // 15% absolute floor

  // ── Gust event ──────────────────────────────────────────────────
  if (!candleGusting && now >= nextGust) {
    candleGusting    = true;
    // Hard gust drops to 15-30% of brightness — nearly out
    uint8_t gustLow  = (uint8_t)((uint16_t)brightness * 15U / 100U);
    uint8_t gustHigh = (uint8_t)((uint16_t)brightness * 30U / 100U);
    candleGustTarget = gustLow + (r % max(1, gustHigh - gustLow));
    candleInterval   = 15; // fast drop into gust
  }

  if (candleGusting) {
    // Drop fast toward gust target
    if (candleBase > candleGustTarget + 4) {
      candleBase -= 4;                    // fast fall
    } else if (candleBase > candleGustTarget) {
      candleBase--;
    } else {
      // Reached bottom — very slow recovery
      candleGusting  = false;
      candleInterval = 60 + (r & 0x3F);  // slow recovery steps
      // Next gust sooner — 2-5 seconds for active flame feel
      nextGust = now + 2000UL + ((uint32_t)(r & 0x7F) * 24UL);
    }
  } else {
    // ── Wide slow drift 45–95% ───────────────────────────────────
    uint8_t driftLow  = (uint8_t)((uint16_t)brightness * 45U / 100U);
    uint8_t driftHigh = (uint8_t)((uint16_t)brightness * 95U / 100U);

    // Randomly change drift direction
    if ((r & 0x0F) == 0) candleDrift = (r & 0x40) ? 1 : -1;

    // Speed varies for organic feel
    uint8_t step = 1 + (r & 0x01); // 1 or 2 steps at a time
    if (candleDrift > 0) {
      candleBase = min((int)candleBase + step, (int)driftHigh);
      if (candleBase >= driftHigh) candleDrift = -1;
    } else {
      candleBase = max((int)candleBase - step, (int)driftLow);
      if (candleBase <= driftLow) candleDrift = 1;
    }

    candleInterval = 25 + (r & 0x3F); // 25-88ms
  }

  // ── Heavy flutter ±15% on every step ────────────────────────────
  int16_t flutter = (int16_t)(r & 0x1F) - 15; // -15 to +16
  int16_t out16   = (int16_t)candleBase + flutter;
  if (out16 < (int16_t)floor) out16 = floor;
  if (out16 > (int16_t)top)   out16 = top;

  candleOut = (uint8_t)out16;
}

// ════════════════════════════════════════════════════════════════════════
//  SETUP
// ════════════════════════════════════════════════════════════════════════
void setup() {
  pinMode(LED_PIN,   OUTPUT);
  pinMode(TOUCH_PIN, INPUT);
  digitalWrite(LED_PIN, LOW);

  uint8_t b = eeprom_read_byte((uint8_t*)EEPROM_BRIGHTNESS);
  if (b >= BRIGHTNESS_MIN && b <= BRIGHTNESS_MAX) {
    brightness          = b;
    fadeStartBrightness = b;
  }

  delay(2000);
  lastTouch = digitalRead(TOUCH_PIN);
}

// ════════════════════════════════════════════════════════════════════════
//  MAIN LOOP
// ════════════════════════════════════════════════════════════════════════
void loop() {
  uint32_t now   = millis();
  bool     touch = digitalRead(TOUCH_PIN);

  // ── Touch edges ───────────────────────────────────────────────────
  if (touch && !lastTouch) {
    touching   = true;
    touchStart = now;
    holdActive = false;
  }
  if (!touch && lastTouch) {
    touching = false;
    if (!holdActive) {
      uint32_t dur = now - touchStart;
      if (dur < TAP_MAX_MS) { tapCount++; lastTapTime = now; }
    }
    holdActive = false;
  }
  lastTouch = touch;

  // ── Tap evaluation ────────────────────────────────────────────────
  if (tapCount > 0 && (now - lastTapTime) > TAP_WAIT_MS) {

    switch (tapCount) {

      case 1:  // ON / OFF
        ledOn = !ledOn;
        if (!ledOn) {
          timerActive = false;
          fadingOut   = false;
          hinting     = false;
          breatheMode = false;
          candleMode  = false;
        }
        break;

      case 2:  // Timer toggle
        ledOn = true;
        if (!timerActive) {
          timerActive         = true;
          fadingOut           = false;
          hinting             = false;
          hint50done          = false;
          hint25done          = false;
          fadeStartBrightness = brightness;
          blinkLED(2, 400, 150);   // 2 blinks — short gap makes both clearly visible
          now        = millis();
          timerStart = now;
        } else {
          if (fadingOut) { brightness = fadeStartBrightness; fadingOut = false; }
          timerActive = false;
          hinting     = false;
          blinkLED(3, 400, 150);   // 3 blinks = timer OFF
          now = millis();
        }
        break;

      case 3:  // Breathing toggle
        breatheMode = !breatheMode;
        candleMode  = false;
        ledOn       = true;
        if (breatheMode) {
          breathePhase    = BREATHE_HALF;
          breatheVal      = brightness;
          lastBreatheTime = now;
        }
        blinkLED(breatheMode ? 2 : 1, 400, 150);
        now = millis();
        eepromPending = true; eepromSaveTime = now;
        break;

      case 4:  // Full brightness
        breatheMode = false;
        candleMode  = false;
        brightness  = BRIGHTNESS_MAX;
        ledOn       = true;
        eepromPending = true; eepromSaveTime = now;
        break;

      case 5:  // Candle toggle
        candleMode  = !candleMode;
        breatheMode = false;
        ledOn       = true;
        if (candleMode) {
          candleBase    = (uint8_t)((uint16_t)brightness * 75U / 100U);
          candleOut     = candleBase;
          candleGusting = false;
          nextGust      = now + 2000UL;
          lastCandleTime = now;
        }
        blinkLED(candleMode ? 2 : 1, 400, 150);
        now = millis();
        break;

      default: // 6+ taps ignored
        break;
    }
    tapCount = 0;
  }

  // ── Hold to dim (solid mode only) ─────────────────────────────────
  if (touching && (now - touchStart) > HOLD_START_MS) {
    holdActive = true;
    if (!ledOn) {
      ledOn = true;
    } else if (!breatheMode && !candleMode && !fadingOut) {
      if ((now - lastDimTime) >= DIM_STEP_MS) {
        lastDimTime = now;
        if (dimUp) {
          brightness += DIM_STEP;
          if (brightness >= BRIGHTNESS_MAX) { brightness = BRIGHTNESS_MAX; dimUp = false; }
        } else {
          if (brightness > BRIGHTNESS_MIN + DIM_STEP) brightness -= DIM_STEP;
          else { brightness = BRIGHTNESS_MIN; dimUp = true; }
        }
        eepromPending = true; eepromSaveTime = now;
      }
    }
  }

  // ── Timer ─────────────────────────────────────────────────────────
  if (timerActive) {
    uint32_t elapsed = now - timerStart;
    if (!hint50done && elapsed >= TIMER_DURATION / 2) {
      hint50done = true;
      if (!fadingOut && !hinting) { hinting = true; hintStart = now; }
    }
    if (!hint25done && elapsed >= (TIMER_DURATION * 3UL / 4)) {
      hint25done = true;
      if (!fadingOut && !hinting) { hinting = true; hintStart = now; }
    }
    if (!fadingOut && elapsed >= (TIMER_DURATION - FADE_DURATION)) {
      fadingOut           = true;
      fadeStartBrightness = brightness;
      hinting             = false;
    }
    if (elapsed >= TIMER_DURATION) {
      ledOn       = false;
      timerActive = false;
      fadingOut   = false;
      breatheMode = false;
      candleMode  = false;
    }
  }

  // ── Mode updates ──────────────────────────────────────────────────
  if (ledOn && !fadingOut) {
    if (breatheMode) updateBreathing(now);
    if (candleMode)  updateCandle(now);
  }

  // ── EEPROM save ───────────────────────────────────────────────────
  if (eepromPending && (now - eepromSaveTime) >= EEPROM_SAVE_MS) {
    eepromPending = false;
    eeprom_update_byte((uint8_t*)EEPROM_BRIGHTNESS, brightness);
  }

  // ── Output ────────────────────────────────────────────────────────
  if (!ledOn) {
    applyOutput(0);
  } else if (fadingOut) {
    uint32_t fe = (now - timerStart) - (TIMER_DURATION - FADE_DURATION);
    uint8_t out = (fe >= FADE_DURATION) ? 0
                : (uint8_t)((uint32_t)fadeStartBrightness * (FADE_DURATION - fe) / FADE_DURATION);
    applyOutput(out);
  } else if (hinting) {
    if (now - hintStart >= HINT_MS) hinting = false;
    applyOutput(brightness / 3);
  } else if (breatheMode) {
    applyOutput(breatheVal);
  } else if (candleMode) {
    applyOutput(candleOut);
  } else {
    applyOutput(brightness);
  }
}
