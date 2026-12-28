// Landing page: language, appearance and the public order settings. English is the source text in index.html.
(()=>{
 const T={
  skip:['Aller au contenu','Zum Inhalt springen'],navLabel:['Sections','Abschnitte'],navHow:['Comment ça marche','So funktioniert es'],navDesigns:['Designs','Designs'],navExport:['Fichiers d’impression','Druckdateien'],navOrder:['Commander','Bestellen'],navFaq:['Questions','Fragen'],
  open:['Ouvrir le studio','Studio öffnen'],heroKicker:['Lampes lithophanes et art photo','Lithophan-Lampen und Fotokunst'],
  heroTitle:['Votre photo, illuminée dans une lampe que vous avez conçue.','Ihr Foto, leuchtend in einer Lampe, die Sie selbst gestaltet haben.'],
  heroLead:['Choisissez une forme, ajoutez une image et voyez-la éclairée en 3D. Téléchargez des fichiers prêts à trancher pour votre imprimante, ou demandez-nous de la fabriquer.','Wählen Sie eine Form, fügen Sie ein Bild hinzu und sehen Sie es beleuchtet in 3D. Laden Sie slicerfertige Dateien für Ihren Drucker herunter oder lassen Sie das Stück von uns fertigen.'],
  start:['Commencer à créer','Jetzt gestalten'],orderCta:['Commander une pièce finie','Fertiges Stück bestellen'],
  fact1:['Gratuit, sans compte','Kostenlos, ohne Konto'],fact2:['Votre photo reste sur votre appareil','Ihr Foto bleibt auf Ihrem Gerät'],fact3:['Anglais, français, allemand','Englisch, Französisch, Deutsch'],
  heroAlt:['Luma Studio affichant la lampe de chevet Reed éclairée avec une photo, la liste des designs à gauche et les réglages à droite','Luma Studio mit der beleuchteten Nachttischlampe Reed samt Foto, links die Designliste und rechts die Einstellungen'],
  howTitle:['Trois étapes de la photo à la lumière','In drei Schritten vom Foto zum Licht'],
  s1t:['Choisissez un design','Design wählen'],s1p:['Suspensions et lampes de chevet, art photo encadré ou une lampe Simple DIY avec toutes ses pièces.','Pendel- und Nachttischlampen, gerahmte Fotokunst oder eine Simple-DIY-Lampe mit allen Teilen.'],
  s2t:['Ajoutez votre photo et ajustez','Foto hinzufügen und anpassen'],s2p:['Réglez la taille, le cadre, le support et la lumière. L’aperçu montre la pièce éclairée et vous avertit si quelque chose ne s’ajuste pas.','Legen Sie Größe, Rahmen, Ständer und Licht fest. Die Vorschau zeigt das Stück beleuchtet und warnt, wenn etwas nicht passt.'],
  s3t:['Imprimez-le ou faites-le fabriquer','Selbst drucken oder fertigen lassen'],s3p:['Téléchargez les fichiers d’impression ou envoyez une demande de commande avec votre design et une estimation de prix.','Laden Sie die Druckdateien herunter oder senden Sie eine Bestellanfrage mit Ihrem Design und einer Preisschätzung.'],
  designsTitle:['Partez d’un design','Mit einem Design beginnen'],designsLead:['Chacun s’ouvre dans le studio, prêt à être modifié.','Jedes öffnet sich im Studio und lässt sich sofort anpassen.'],
  tagBedside:['Lampe de chevet','Nachttischlampe'],tagCeiling:['Suspension','Pendelleuchte'],tagArt:['Art photo','Fotokunst'],tagDiy:['Simple DIY','Simple DIY'],
  cReed:['Lanterne élancée et cannelée','Schlanke, kannelierte Laterne'],cAura:['Capsule douce et arrondie','Sanft gerundete Kapsel'],cKite:['Suspension à facettes','Facettierte Pendelleuchte'],cDune:['Suspension cannelée pour paysages','Kannelierte Pendelleuchte für Landschaften'],
  cHeart:['Souvenir avec cadre et support','Andenken mit Rahmen und Ständer'],cOval:['Médaillon portrait','Porträtmedaillon'],cHex:['Tuile photo à six côtés','Sechseckige Fotokachel'],cLuna:['Lampe enveloppante, toutes pièces incluses','Rundum-Lampe, alle Teile enthalten'],
  allDesigns:['Voir tous les designs dans le studio','Alle Designs im Studio ansehen'],
  exportTitle:['Des fichiers d’impression pour votre trancheur','Druckdateien für Ihren Slicer'],exportLead:['Tout se trouve dans la section Impression du studio, au même endroit.','Alles befindet sich im Bereich Druck des Studios, an einem Ort.'],
  exBambu:['Un projet 3MF avec les pièces disposées sur des plateaux, les couleurs attribuées et les réglages d’impression demandés. Les projets Simple DIY sont préparés pour les imprimantes Bambu Lab.','Ein 3MF-Projekt mit auf Platten angeordneten Teilen, zugewiesenen Farben und angeforderten Druckeinstellungen. Simple-DIY-Projekte sind für Bambu-Lab-Drucker vorbereitet.'],
  exOrca:['Le même projet 3MF s’ouvre dans OrcaSlicer. Choisissez votre imprimante et votre filament, puis vérifiez les réglages avant de trancher.','Dasselbe 3MF-Projekt lässt sich in OrcaSlicer öffnen. Wählen Sie Ihren Drucker und Ihr Filament und prüfen Sie die Einstellungen vor dem Slicen.'],
  exStl:['Des pièces STL séparées dans un ZIP pour tout autre trancheur, plus de petites pièces de test d’ajustement à imprimer d’abord.','Einzelne STL-Teile in einer ZIP-Datei für jeden anderen Slicer, dazu kleine Passproben zum Vorabdruck.'],
  exNote:['Les lithophanes couleur utilisent le blanc, le cyan, le magenta et le jaune dans quatre emplacements et nécessitent une image plate. Aucun G-code n’est produit : vous tranchez et vérifiez toujours le résultat vous-même.','Farb-Lithophanien nutzen Weiß, Cyan, Magenta und Gelb in vier Slots und benötigen ein flaches Bild. Es wird kein G-Code erzeugt: Sie slicen und prüfen das Ergebnis immer selbst.'],
  orderTitle:['Pas d’imprimante ? Demandez une pièce finie.','Kein Drucker? Fragen Sie ein fertiges Stück an.'],
  orderLead:['Le studio affiche un prix approximatif pendant que vous créez. Quand le résultat vous plaît, envoyez une demande de commande avec votre design. Vous recevez un devis personnel avant toute fabrication.','Das Studio zeigt beim Gestalten einen ungefähren Preis. Wenn Sie zufrieden sind, senden Sie eine Bestellanfrage mit Ihrem Design. Sie erhalten ein persönliches Angebot, bevor etwas gefertigt wird.'],
  o1:['Estimation détaillée pendant la création','Aufgeschlüsselte Schätzung beim Gestalten'],o2:['Votre design accompagne la demande','Ihr Design wird mit der Anfrage übermittelt'],o3:['Rien n’est facturé en ligne','Online wird nichts berechnet'],
  orderStart:['Créer et demander un devis','Gestalten und Angebot anfragen'],orderHint:['Ouvrez Estimation dans l’en-tête du studio quand votre design est prêt.','Öffnen Sie Schätzung in der Kopfzeile des Studios, wenn Ihr Design fertig ist.'],
  faqTitle:['Questions','Fragen'],
  q1:['Ma photo est-elle envoyée ?','Wird mein Foto hochgeladen?'],a1:['Non. Votre photo est traitée dans votre navigateur et reste sur votre appareil. Elle ne le quitte que si vous choisissez de l’inclure dans une demande de commande.','Nein. Ihr Foto wird in Ihrem Browser verarbeitet und bleibt auf Ihrem Gerät. Es verlässt Ihr Gerät nur, wenn Sie es einer Bestellanfrage beifügen.'],
  q2:['Quelles imprimantes puis-je utiliser ?','Welche Drucker kann ich verwenden?'],a2:['Toute imprimante FDM grâce aux pièces STL. Les projets 3MF demandent les réglages de la Bambu Lab X1 Carbon ; sélectionnez votre imprimante et votre filament dans le trancheur.','Jeden FDM-Drucker über die STL-Teile. Die 3MF-Projekte fordern Einstellungen für den Bambu Lab X1 Carbon an; wählen Sie Ihren eigenen Drucker und Ihr Filament im Slicer.'],
  q3:['Faut-il un compte ou une installation ?','Brauche ich ein Konto oder eine Installation?'],a3:['Non. Le studio fonctionne dans le navigateur. Il existe aussi une version en un seul fichier que vous pouvez conserver et utiliser sans connexion internet.','Nein. Das Studio läuft im Browser. Es gibt auch eine Ein-Datei-Version, die Sie behalten und ohne Internetverbindung nutzen können.'],
  q4:['Puis-je imprimer en couleur ?','Kann ich in Farbe drucken?'],a4:['Oui, pour les images plates : le studio sépare la photo en couches blanche, cyan, magenta et jaune pour une imprimante multi-matériaux à quatre emplacements. Les abat-jour courbes sont monochromes.','Ja, bei flachen Bildern: Das Studio trennt das Foto in weiße, cyanfarbene, magentafarbene und gelbe Schichten für einen Mehrmaterialdrucker mit vier Slots. Gewölbte Schirme sind einfarbig.'],
  q5:['Mon design est-il enregistré ?','Wird mein Design gespeichert?'],a5:['Le studio conserve votre design en cours sur cet appareil et propose de le reprendre la prochaine fois. Enregistrer le design télécharge aussi un fichier à rouvrir ou à partager.','Das Studio behält Ihr aktuelles Design auf diesem Gerät und bietet beim nächsten Mal an, es fortzusetzen. Design speichern lädt außerdem eine Datei herunter, die Sie erneut öffnen oder teilen können.'],
  q6:['Est-ce sûr à utiliser ?','Ist die Nutzung sicher?'],a6:['Utilisez uniquement des lumières LED et des bougies chauffe-plat LED sans flamme, jamais de bougie ni de flamme nue. Imprimez d’abord les tests d’ajustement. Les designs ne sont pas des produits certifiés : la fixation, la sécurité électrique et thermique restent à vérifier par vous.','Verwenden Sie nur LED-Leuchten und flammenlose LED-Teelichter, niemals eine Kerze oder offene Flamme. Drucken Sie zuerst die Passproben. Die Designs sind keine zertifizierten Produkte: Befestigung sowie elektrische und thermische Sicherheit müssen Sie selbst prüfen.'],
  footLine:['Lampes lithophanes et art photo pour l’impression 3D.','Lithophan-Lampen und Fotokunst für den 3D-Druck.'],moreLabel:['Plus','Mehr'],offline:['Version hors ligne','Offline-Version'],source:['Code source sur GitHub','Quellcode auf GitHub'],contact:['Contact','Kontakt']
 };
 const extra={
  title:['Luma Studio · Design photo lamps and lithophanes for 3D printing','Luma Studio · Créez des lampes photo et des lithophanes à imprimer en 3D','Luma Studio · Fotolampen und Lithophanien für den 3D-Druck gestalten'],
  dark:['Dark mode','Mode sombre','Dunkler Modus'],light:['Light mode','Mode clair','Heller Modus'],lang:['Language','Langue','Sprache'],
  facts:['Made to order up to {mm} mm. Minimum order {min}.','Fabrication sur commande jusqu’à {mm} mm. Commande minimale {min}.','Anfertigung auf Bestellung bis {mm} mm. Mindestbestellwert {min}.']
 };
 const codes=['en','fr','de'],$=id=>document.getElementById(id),root=document.documentElement;
 let lang='en',settings=null;
 try{lang=localStorage.getItem('lumaLang')||navigator.language.slice(0,2)}catch{}
 if(!codes.includes(lang))lang='en';
 const source=new Map();
 function paint(){
  const n=codes.indexOf(lang);root.lang=lang;$('lang').value=lang;
  for(const el of document.querySelectorAll('[data-t]')){if(!source.has(el))source.set(el,el.textContent);el.textContent=n?T[el.dataset.t][n-1]:source.get(el)}
  for(const el of document.querySelectorAll('[data-ta]')){const a=el.tagName==='IMG'?'alt':'aria-label',k=el.dataset.ta+'|';if(!source.has(k))source.set(k,el.getAttribute(a));el.setAttribute(a,n?T[el.dataset.ta][n-1]:source.get(k))}
  document.title=extra.title[n];$('lang').setAttribute('aria-label',extra.lang[n]);
  const dark=root.dataset.theme==='dark',b=$('theme');
  b.setAttribute('aria-label',extra[dark?'light':'dark'][n]);b.title=extra[dark?'light':'dark'][n];b.setAttribute('aria-pressed',String(dark));
  b.innerHTML=dark?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>':'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const f=$('orderFacts');f.hidden=!settings;
  if(settings)f.textContent=extra.facts[n].replace('{mm}',settings.maxOrderMm).replace('{min}',new Intl.NumberFormat(lang,{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(settings.minimumPrice));
 }
 $('lang').onchange=e=>{lang=e.target.value;try{localStorage.setItem('lumaLang',lang)}catch{}paint()};
 $('theme').onclick=()=>{const next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;try{localStorage.setItem('lumaTheme',next)}catch{}paint()};
 paint();
 if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
 fetch('settings.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{
  if(!v||v.mode==='off')return;
  if(Number.isFinite(v.maxOrderMm)&&Number.isFinite(v.minimumPrice)){settings=v;paint()}
  if(/^[^@\s<>"]+@[^@\s<>"]+\.[a-z]{2,}$/i.test(v.contactEmail||'')){$('mail').href='mailto:'+v.contactEmail;$('mail').hidden=false}
 }).catch(()=>{});
})();
