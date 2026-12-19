# Luma controller • Board and firmware guide

Read SAFETY.md first. You are responsible for assessing, assembling, testing and using the circuit and battery. Disconnect the cell and all external power before soldering. Photograph the component markings and orientation of the modules you plan to use.

## 1  Identify the revision

Use lithophane_lamp.kicad_pro with its matching schematic and PCB. KiCad 10.0.8 reported zero schematic errors or warnings and zero unrouted connections. The PCB has three dangling via warnings, two clipped references and twelve schematic comparison warnings concerning four mounting holes with duplicate references and five value differences. Review the reports. Passive connector symbols cannot check internal module pinouts. The supplied Gerbers are review plots. They have not been compared with the board order used for the working prototype.

The controller uses a two-layer 70 × 50 × 1.6 mm board. View the component side with the two isolated pads at the top. The four Ø2.1 mm holes have centres in mm from the top left, measured right and down.
  Upper pair   (3.18, 4.20) and (66.57, 4.63)
  Lower pair   (3.51, 45.69) and (66.56, 45.36)
View the open tray with the touch symbol above the port. Rotate the component-side drawing 90° counterclockwise. Its top edge faces the left USB wall, with the charger near the lower end. The legacy 51 mm tray keeps the controls on the right. The USB-C socket is on the charging module. Check the printed coupon with that module mounted. The nominal centre is 13.965 mm from the lower end along the 70 mm edge, and 4.37 mm above the top surface of the PCB. The four M2 bosses raise both PCB and port by 3 mm. The assembled height allowance is 18 mm including the PCB. Confirm the tallest solder joint underneath clears the floor. If a clip tray is used, check that the board has a flat insulated underside with no projecting leads.

## 2  Review the electrical connections before ordering

The CAD file takes precedence for copper connectivity. Compare it with the original physical build and each module datasheet. The following pin numbers refer to the PCB headers, with pad 1 square or marked. They are separate from ATtiny IC pin numbers.

- Attiny1.1 is the intended 5 V rail. Pin 2 is load ground. Pin 3 is unused. Attiny2.1 reaches the IRLZ44N gate and R1. Attiny2.2 reaches Touch1.2. The firmware expects Digispark P0 for PWM and P1 for touch. Verify their order with continuity. The two isolated pads named p1 and p2 have no signal connection.
- Touch1 pads 1, 2, 3 are load ground, signal and the intended 5 V rail. Check the TTP223 module pin order. Select momentary active HIGH operation.
- LED1.1 is the intended 5 V supply. LED1.2 is the switched drain. A direct connection from LED1.2 to ground would bypass the transistor. Mossfet1 pads 1, 2, 3 route to gate, drain and source respectively. R1 is 10 kΩ from gate to load ground.
- Ch1.1 runs to Boost1.3, the intended input of the step-up converter. The name /3V is a net label. The actual battery voltage varies. Ch1.6 is load ground. Ch1.2 and Ch1.5 reach BT1.2 and BT1.1 respectively. Ch1.3 and Ch1.4 are unused. Match the protected module's B+, B−, OUT+ and OUT− before soldering. Never bridge B− to OUT− on the carrier.
- Boost1.1 reaches the intended 5 V rail, pin 2 reaches load ground, and pin 3 reaches the charger output. Confirm the actual T64 pin order. C1 is a 100 nF ceramic across the rail and load ground.
- The polarized C2 footprint places pad 1 on BT1.2 and pad 2 on BT1.1. The supplied component list describes a 100 µF capacitor at the boost output instead. Confirm the original assembly and polarity before fitting C2. Never bridge those two supplies to reconcile the descriptions.
- The battery listing describes a 1.25 mm connector. The BT1 footprint is PH 2.00 mm. Inspect the installed connector and verify polarity through the complete harness. Never force a plug or assume wire colours establish polarity.

## 3  Prepare a board

Open the project in KiCad. Compare the six-pin charger module and both Digispark rows against a 1:1 paper plot. Check actual spacing, edge projection and access for mating cables. Run ERC, DRC and schematic comparison with the installed libraries. Address the warnings and the differences above. The existing power tracks are 0.20 mm wide. Check copper thickness, current, voltage drop and temperature rise at the intended load before ordering. Replot after any change. Inspect both copper layers, solder masks, silkscreen, outline, plated and non-plated holes together in a Gerber viewer. Check scale and drill alignment. Build one pilot board first.

## 4  Flash the module

Use a compatible Digispark ATtiny85 with the appropriate bootloader. In Arduino IDE, open the sketch in the led_simple folder. Select the matching Digispark core and clock. The supplied project specifies Digispark Default at 16.5 MHz with Micronucleus. Compile with that toolchain. With lamp power disconnected, start upload and connect the isolated module through the appropriate USB-pad jig when prompted. Verify the USB contact order. Disconnect the programming lead before attaching lamp power. The TP4056 port charges the cell. It cannot upload firmware.

The original sketch is preserved. Its 8-bit dimming increment can wrap near full brightness. Check hold-to-dim at maximum, tap timing, startup and all timer transitions before relying on the controls. The 2-second delay starts after the bootloader. A single tap is evaluated after the 600 ms tap window.

## 5  Populate and test

With all power disconnected, inspect the bare PCB for damage or conductive debris. Check isolation between supply and return and continuity against the pin list. Fit the resistor and ceramic capacitor, low headers, verified polarized parts, horizontal MOSFET and connectors, then the modules. Keep the transistor tab insulated from other conductors. Inspect both sides for bridges, reversed parts and proud lead ends. Clean the board and check again before power.

Have a qualified builder verify the charger, protection and converter individually using suitable current-limited test equipment. Confirm expected polarity and the regulated 5 V rail before attaching the controller and lighting. Test the sensor and a representative small load first. Measure full-brightness draw per metre of actual tape. Check the full intended load, low-cell conditions, idle draw, regulator temperature and cable losses. Verify the permitted charge current, cutoff and termination separately. Isolate the load while charging unless the design has a verified power path. Never program with the battery connected.

## 6  Lighting and final checks

The reference tape is PAUTIX B08S3TM81M, 2 m, 640 emitters, 4000 K. Measure the tape width, total height, cut marks and power on the actual product. The holder values start as examples. Confirm any inline dimmer is compatible with the intended 5 V PWM circuit. Check single-colour, constant-voltage sections and their polarity individually. A qualified builder should size the insulated parallel feed and returns for the combined load. Keep the conductors clear of LEDs, hooks, sharp ends and screw seats. Check brightness across the diffuser before closing. Monitor the assembled lamp under supervision for heat and stability.

One tap switches the light. Two taps toggle the 30-minute timer with two blinks for on and three for off. Three taps toggle approximately 8-second breathing. Four select full brightness. Five toggle candle mode. Hold in steady mode to dim. Brightness is saved after 3 seconds. The timer gives hints at 15 and 22.5 minutes and fades over the final minute.

If the light is dead, isolate power and recheck polarity, output voltage and the gate connection. For false touches check the thin wall, sensor mode, insulation and lead routing. For resets or flicker stop the test and check supply sag, current limits and temperature before retrying.
