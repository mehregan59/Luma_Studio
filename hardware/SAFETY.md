# PCB and battery safety • Builder responsibility

The designer reports that the original PCB works in their own build. These DIY reference files are provided as supplied, without warranty. This project carries no independent electrical, battery, thermal or product-safety certification. A different module, board revision, LED load, battery or enclosure can change the risks.

You assume responsibility for sourcing compatible components, making and inspecting the board, soldering, firmware, wiring, electrical protection, testing, thermal management, charging, storage and operation. If you lack the equipment or experience to check a LiPo circuit, get qualified help before applying power. To the extent permitted by applicable law, the contributors disclaim liability for loss, injury or damage from building, modifying or using the project. This notice does not affect rights that cannot be waived.

Lithium batteries can cause burns or fire. Never use a punctured, swollen, damaged or excessively hot pack. Stop use immediately if it overheats, leaks, hisses or smokes. Move away and call emergency services for a suspected battery fire. Never short, crush, bend or solder directly to a pouch. Keep it clear of sharp edges and hot parts. Never leave charging unattended. Follow the cell manufacturer's storage and recycling instructions.

Use a compatible protected single-cell pack. Verify polarity with a meter, including any adapter. Match cell voltage, charge current, protection, connector, wire and converter ratings to the entire circuit. The reference charger is for a single 1S pack. Extra bays are mechanical provisions only. Never connect individual packs together using this guide. A protection module alone does not establish a safe power path while charging. Disconnect the lamp load during charging unless a competent designer has verified simultaneous operation and reliable charge termination. The touch control only switches the lighting.

The app estimates nominal loads. Neither a green geometry indicator nor an estimated runtime verifies electrical compatibility. The unverified PAUTIX load, C2 connection, battery plug and module pin order need confirmation for each build.

## Technical references

- US Fire Administration, battery hazards and charging precautions
  https://www.usfa.fema.gov/blog/lithium-ion-batteries/
- NanJing Top Power, TP4056 single-cell charger and charge termination
  https://www.toppwr.com/uploadfile/file/20230304/640301eae1260.pdf
- Microchip AN1149, charging with the load connected
  https://www.microchip.com/en-us/application-notes/an1149
- JST PH, 2.00 mm connector family
  https://www.jst-mfg.com/product/pdf/eng/ePH.pdf
- IPC-2152, conductor sizing and temperature rise
  https://www.ipc.org/TOC/IPC-2152.pdf
