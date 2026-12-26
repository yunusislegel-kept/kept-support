// Every text on the landing page. The words match the app and its App Store
// page, so change them there too.
export const locales = {
  en: {
    meta: {
      title: "Retype – PDF editor and clipboard history for Mac",
      description: "Click a line in a PDF and type. Sign and annotate PDFs, mark up screenshots, trim videos and find everything you copied. It all stays on your Mac."
    },
    nav: { label: "Main", skip: "Skip to content", privacy: "Privacy", support: "Support", language: "Language", download: "Download" },
    hero: {
      title: "Click a line in a PDF and type",
      text: "Retype is a PDF editor and a clipboard history in one Mac app. Fix what you copied, then paste it where you need it.",
      button: "Get it on the Mac App Store",
      note: "Free to start. Needs macOS 13 or later.",
      alt: "An invoice open in Retype. The cursor is in the total, which has just been changed."
    },
    pdf: {
      title: "What you can do with a PDF",
      items: [
        ["Edit the text", "Retype matches the font, the size and the color. Undo every step with ⌘Z."],
        ["Sign and mark up", "Add a signature, highlights, drawings, arrows, pictures and your own text."],
        ["Move pictures", "Move, replace or remove the pictures and logos on a page."],
        ["Read a scan", "Recognize the text on a scanned page. It happens on your Mac."]
      ]
    },
    library: {
      title: "Everything you copied, in one place",
      text: "Text, links, code, colors, pictures, PDFs, videos and files. See what is in a clip before you paste it, and pin what you need often.",
      alt: "The Retype window: types on the left, copies in the middle, the chosen picture on the right."
    },
    panel: {
      title: "Find it without the mouse",
      text: "Press ⌘⇧V in any app, type a word and press Return. You can also line up several clips and paste them in order.",
      alt: "The Quick Panel with the word “invoice” typed in and the invoice in the preview."
    },
    image: {
      title: "Arrows, numbers and blur",
      text: "Crop a screenshot, point at what matters and blur what nobody should see. The result is on your clipboard, and the original stays.",
      alt: "A screenshot with numbers, an arrow and blurred addresses."
    },
    video: {
      title: "Trim a video, point things out",
      text: "Shorten it, crop it, and put arrows, text or blur exactly where they are needed.",
      alt: "A video of a lake with a title and an arrow. Below it, the part that stays is marked."
    },
    privacy: {
      title: "Everything stays on your Mac",
      points: [
        "No account, no cloud, no tracking.",
        "What password managers mark as private is not saved.",
        "Passwords, keys and card numbers are masked before a copy is saved.",
        "Retype works without special permissions. macOS asks only if you want Retype to press ⌘V for you."
      ],
      link: "Read the privacy policy"
    },
    plans: {
      title: "Start free, buy Pro once",
      free: "Free",
      freeItems: ["The latest 25 clips", "Search, Sessions and all six themes", "3 pins and 1 saved text", "3 saved edits each for PDFs, images and videos"],
      pro: "Retype Pro, no subscription",
      proItems: ["History without a limit", "Unlimited pins, edits and saved texts", "Filters by type and Private Mode", "Up to 100 rules for apps and websites"]
    },
    questions: {
      title: "Questions",
      items: [
        ["Can Retype edit every PDF?", "No. Some PDFs are protected or signed, others are built in a way that can’t be changed without damage. Retype tells you so and leaves those parts alone. PDFs can be up to 250 MB, and in a long one you can edit the first 80 pages."],
        ["Does Retype upload what I copy?", "No. Everything you copy and edit stays on your Mac. Retype has no server and no account. Your browser or mail app opens only when you click a link to our website or to support, and clips are never attached. Apple handles purchases."],
        ["Can Retype paste for me?", "Yes, if you want it to. Choosing a clip copies it, and you press ⌘V where you need it. Turn on Paste automatically and Retype presses ⌘V for you. macOS allows that only with your permission and asks once. Everything else works without it."],
        ["What happens to the original when I edit?", "It stays. Done saves your edit as a new clip, copies it and closes the editor. To change the original instead, choose Replace Original from the menu next to Done."],
        ["Can I move my history to another Mac?", "Yes. Export all clips in Settings → Backups, move the file with AirDrop or a drive, and import it on the other Mac. Free imports the latest 25 clips, Pro all of them."],
        ["Is this the app that was called Kept?", "Yes. Kept is called Retype from version 3.0 on. It is the same app with a new name and a new look. Update it in the App Store, and your clips, your settings and Pro are still there."]
      ]
    },
    end: { title: "Copy it. Fix it. Paste it." },
    footer: { label: "More", terms: "Terms of Use", contact: "Contact" }
  },
  tr: {
    meta: {
      title: "Retype – Mac için PDF düzenleyici ve pano geçmişi",
      description: "PDF’te bir satıra tıklayıp yazın. PDF imzalayın, ekran görüntüsüne ok koyun, video kısaltın, kopyaladığınız her şeyi bulun. Hepsi Mac’inizde kalır."
    },
    nav: { label: "Ana menü", skip: "İçeriğe geç", privacy: "Gizlilik", support: "Destek", language: "Dil", download: "İndir" },
    hero: {
      title: "PDF’te bir satıra tıklayın ve yazın",
      text: "Retype, PDF düzenleyiciyle pano geçmişini tek Mac uygulamasında birleştirir. Kopyaladığınızı düzeltin, sonra istediğiniz yere yapıştırın.",
      button: "Mac App Store’dan indirin",
      note: "Ücretsiz başlayın. macOS 13 veya sonrası gerekir.",
      alt: "Retype’ta açık bir fatura. İmleç, az önce değiştirilen toplamda duruyor."
    },
    pdf: {
      title: "PDF ile neler yapabilirsiniz",
      items: [
        ["Yazıyı düzenleyin", "Retype yazı tipini, boyutu ve rengi uydurur. Her adımı ⌘Z ile geri alın."],
        ["İmzalayın, işaretleyin", "İmza, vurgu, çizim, ok, görsel ve kendi yazınızı ekleyin."],
        ["Görselleri taşıyın", "Sayfadaki görselleri ve logoları taşıyın, değiştirin ya da kaldırın."],
        ["Taranmış sayfayı okutun", "Taranmış sayfadaki metni tanıyın. Bu işlem Mac’inizde yapılır."]
      ]
    },
    library: {
      title: "Kopyaladığınız her şey tek yerde",
      text: "Metin, bağlantı, kod, renk, görsel, PDF, video ve dosyalar. Yapıştırmadan önce içinde ne olduğunu görün, sık kullandıklarınızı sabitleyin.",
      alt: "Retype penceresi: solda türler, ortada kopyalar, sağda seçilen görsel."
    },
    panel: {
      title: "Fareye uzanmadan bulun",
      text: "Herhangi bir uygulamada ⌘⇧V’ye basın, bir kelime yazın, Return’e basın. Birkaç öğeyi sıraya koyup arka arkaya da yapıştırabilirsiniz.",
      alt: "Hızlı Panel. Aramaya “fatura” yazılmış, önizlemede fatura görünüyor."
    },
    image: {
      title: "Oklar, numaralar, bulanıklaştırma",
      text: "Ekran görüntüsünü kırpın, önemli yeri gösterin, kimsenin görmemesi gerekeni bulanıklaştırın. Sonuç panonuzdadır, orijinali kalır.",
      alt: "Üzerinde numaralar, bir ok ve bulanıklaştırılmış adresler olan ekran görüntüsü."
    },
    video: {
      title: "Videoyu kısaltın, önemli yeri gösterin",
      text: "Kısaltın, kırpın; oku, yazıyı ya da bulanıklığı tam gereken yere koyun.",
      alt: "Üzerinde başlık ve ok olan bir göl videosu. Altında kalacak bölüm işaretli."
    },
    privacy: {
      title: "Her şey Mac’inizde kalır",
      points: [
        "Hesap yok, bulut yok, izleme yok.",
        "Parola yöneticilerinin gizli işaretlediği kopyalar kaydedilmez.",
        "Parolalar, anahtarlar ve kart numaraları kaydedilmeden önce gizlenir.",
        "Retype özel izin olmadan çalışır. macOS yalnızca ⌘V’ye sizin yerinize Retype’ın basmasını isterseniz sorar."
      ],
      link: "Gizlilik politikasını okuyun (İngilizce)"
    },
    plans: {
      title: "Ücretsiz başlayın, Pro’yu bir kez alın",
      free: "Ücretsiz",
      freeItems: ["Son 25 öğe", "Arama, Oturumlar ve altı temanın hepsi", "3 sabitleme ve 1 kayıtlı metin", "PDF, görsel ve video için 3’er kayıt"],
      pro: "Retype Pro, abonelik değil",
      proItems: ["Sınırsız geçmiş", "Sınırsız sabitleme, düzenleme ve kayıtlı metin", "Türe göre filtreleme ve Özel Mod", "Uygulamalar ve siteler için 100’e kadar kural"]
    },
    questions: {
      title: "Sorular",
      items: [
        ["Retype her PDF’i düzenleyebilir mi?", "Hayır. Bazı PDF’ler korumalı ya da imzalıdır, bazıları da zarar görmeden değiştirilemeyecek biçimde hazırlanmıştır. Retype bunu size söyler ve o bölümlere dokunmaz. PDF’ler 250 MB’a kadar olabilir; uzun bir PDF’in ilk 80 sayfasını düzenleyebilirsiniz."],
        ["Retype kopyaladıklarımı bir yere yükler mi?", "Hayır. Kopyaladığınız ve düzenlediğiniz her şey Mac’inizde kalır. Retype’ın sunucusu da hesabı da yoktur. Tarayıcınız ya da e-posta uygulamanız yalnızca sitemize veya desteğe giden bir bağlantıya tıkladığınızda açılır; öğeleriniz asla eklenmez. Satın alma işlemlerini Apple yürütür."],
        ["Retype benim yerime yapıştırabilir mi?", "Evet, isterseniz. Seçtiğiniz öğe kopyalanır, siz gereken yerde ⌘V’ye basarsınız. “Otomatik yapıştır”ı açarsanız ⌘V’ye sizin yerinize Retype basar. macOS buna yalnızca izninizle olanak tanır ve bir kez sorar. Geri kalan her şey bu izin olmadan da çalışır."],
        ["Düzenleyince orijinaline ne olur?", "Olduğu gibi kalır. “Tamam” düzenlemenizi yeni bir öğe olarak kaydeder, kopyalar ve düzenleyiciyi kapatır. Orijinali değiştirmek isterseniz “Tamam”ın yanındaki menüden “Orijinali Değiştir”i seçin."],
        ["Geçmişimi başka bir Mac’e taşıyabilir miyim?", "Evet. Ayarlar → Yedekler’den bütün öğeleri dışa aktarın, dosyayı AirDrop ya da bir diskle taşıyın ve diğer Mac’te içe aktarın. Ücretsiz sürüm son 25 öğeyi, Pro hepsini alır."],
        ["Kept adlı uygulama bu mu?", "Evet. Kept, 3.0 sürümüyle birlikte Retype adını aldı. Aynı uygulama; adı ve görünümü yenilendi. App Store’dan güncellediğinizde öğeleriniz, ayarlarınız ve Pro yerinde durur."]
      ]
    },
    end: { title: "Kopyalayın. Düzeltin. Yapıştırın." },
    footer: { label: "Diğer", terms: "Kullanım Koşulları", contact: "İletişim" }
  },
  de: {
    meta: {
      title: "Retype – PDF-Editor und Zwischenablage-Verlauf für den Mac",
      description: "Zeile im PDF anklicken und tippen. PDFs signieren, Bildschirmfotos beschriften, Videos kürzen und alles Kopierte wiederfinden. Alles bleibt auf Ihrem Mac."
    },
    nav: { label: "Hauptmenü", skip: "Zum Inhalt", privacy: "Datenschutz", support: "Support", language: "Sprache", download: "Laden" },
    hero: {
      title: "Zeile im PDF anklicken und tippen",
      text: "Retype ist PDF-Editor und Zwischenablage-Verlauf in einer Mac-App. Korrigieren Sie, was Sie kopiert haben, und fügen Sie es ein, wo Sie es brauchen.",
      button: "Im Mac App Store laden",
      note: "Gratis starten. Ab macOS 13.",
      alt: "Eine Rechnung in Retype. Die Schreibmarke steht in der Summe, die gerade geändert wurde."
    },
    pdf: {
      title: "Was Sie mit einem PDF machen können",
      items: [
        ["Text bearbeiten", "Retype passt Schrift, Größe und Farbe an. Jeder Schritt lässt sich mit ⌘Z widerrufen."],
        ["Signieren und markieren", "Unterschrift, Markierungen, Zeichnungen, Pfeile, Bilder und eigenen Text hinzufügen."],
        ["Bilder verschieben", "Bilder und Logos auf der Seite verschieben, ersetzen oder entfernen."],
        ["Scans lesen", "Text auf einer gescannten Seite erkennen, direkt auf Ihrem Mac."]
      ]
    },
    library: {
      title: "Alles Kopierte an einem Ort",
      text: "Text, Links, Code, Farben, Bilder, PDFs, Videos und Dateien. Sehen Sie vor dem Einfügen, was in einem Element steckt, und heften Sie an, was Sie oft brauchen.",
      alt: "Das Retype-Fenster: links die Typen, in der Mitte die Kopien, rechts das gewählte Bild."
    },
    panel: {
      title: "Finden, ohne zur Maus zu greifen",
      text: "Drücken Sie in einer beliebigen App ⌘⇧V, tippen Sie ein Wort und drücken Sie die Eingabetaste. Mehrere Elemente lassen sich aufreihen und nacheinander einfügen.",
      alt: "Das Schnellpanel. Gesucht wird „Rechnung“, die Vorschau zeigt die Rechnung."
    },
    image: {
      title: "Pfeile, Nummern, Weichzeichnen",
      text: "Schneiden Sie ein Bildschirmfoto zu, zeigen Sie auf das Wichtige und zeichnen Sie weich, was niemand sehen soll. Das Ergebnis liegt in der Zwischenablage, das Original bleibt.",
      alt: "Ein Bildschirmfoto mit Nummern, einem Pfeil und weichgezeichneten Adressen."
    },
    video: {
      title: "Video kürzen, Wichtiges zeigen",
      text: "Kürzen, zuschneiden und Pfeile, Text oder Weichzeichner genau dort einsetzen, wo sie gebraucht werden.",
      alt: "Ein Video von einem See mit Titel und Pfeil. Darunter ist der Teil markiert, der bleibt."
    },
    privacy: {
      title: "Alles bleibt auf Ihrem Mac",
      points: [
        "Kein Konto, keine Cloud, kein Tracking.",
        "Was Passwortmanager als privat markieren, wird nicht gesichert.",
        "Passwörter, Schlüssel und Kartennummern werden vor dem Sichern unkenntlich gemacht.",
        "Retype braucht keine besonderen Berechtigungen. macOS fragt nur, wenn Retype ⌘V für Sie drücken soll."
      ],
      link: "Datenschutzerklärung lesen (Englisch)"
    },
    plans: {
      title: "Gratis starten, Pro einmal kaufen",
      free: "Gratis",
      freeItems: ["Die letzten 25 Elemente", "Suche, Sitzungen und alle sechs Themes", "3 angeheftete Elemente und 1 gespeicherter Text", "Je 3 gesicherte Bearbeitungen für PDFs, Bilder und Videos"],
      pro: "Retype Pro, kein Abo",
      proItems: ["Verlauf ohne Limit", "Unbegrenzt anheften, bearbeiten und Texte speichern", "Nach Typ filtern und Privat-Modus", "Bis zu 100 Regeln für Apps und Websites"]
    },
    questions: {
      title: "Fragen",
      items: [
        ["Kann Retype jedes PDF bearbeiten?", "Nein. Manche PDFs sind geschützt oder signiert, andere so aufgebaut, dass eine Änderung sie beschädigen würde. Retype sagt Ihnen das und lässt diese Teile unberührt. PDFs dürfen bis zu 250 MB groß sein, und in einem langen PDF können Sie die ersten 80 Seiten bearbeiten."],
        ["Lädt Retype hoch, was ich kopiere?", "Nein. Alles, was Sie kopieren und bearbeiten, bleibt auf Ihrem Mac. Retype hat keinen Server und kein Konto. Browser oder Mail öffnen sich nur, wenn Sie auf einen Link zu unserer Website oder zum Support klicken, und es werden nie Elemente angehängt. Käufe wickelt Apple ab."],
        ["Kann Retype für mich einfügen?", "Ja, wenn Sie das möchten. Ein ausgewähltes Element wird kopiert, und Sie drücken ⌘V, wo Sie es brauchen. Mit „Automatisch einfügen“ drückt Retype ⌘V für Sie. macOS lässt das nur mit Ihrer Erlaubnis zu und fragt einmal. Alles andere funktioniert auch ohne."],
        ["Was passiert beim Bearbeiten mit dem Original?", "Es bleibt. „Fertig“ sichert Ihre Bearbeitung als neues Element, kopiert sie und schließt den Editor. Wenn Sie stattdessen das Original ändern möchten, wählen Sie „Original ersetzen“ im Menü neben „Fertig“."],
        ["Kann ich meinen Verlauf auf einen anderen Mac übertragen?", "Ja. Exportieren Sie unter Einstellungen → Backups alle Elemente, übertragen Sie die Datei per AirDrop oder Laufwerk und importieren Sie sie auf dem anderen Mac. Kostenlos werden die 25 neuesten Elemente importiert, mit Pro alle."],
        ["Ist das die App, die früher Kept hieß?", "Ja. Ab Version 3.0 heißt Kept Retype. Es ist dieselbe App mit neuem Namen und neuem Aussehen. Aktualisieren Sie sie im App Store: Ihre Elemente, Ihre Einstellungen und Pro sind weiterhin da."]
      ]
    },
    end: { title: "Kopieren. Ändern. Einfügen." },
    footer: { label: "Mehr", terms: "Nutzungsbedingungen", contact: "Kontakt" }
  },
  fr: {
    meta: {
      title: "Retype – Éditeur de PDF et historique du presse-papiers pour Mac",
      description: "Cliquez sur une ligne du PDF et écrivez. Signez et annotez des PDF, des captures et des vidéos, et retrouvez tout ce que vous avez copié, sur votre Mac."
    },
    nav: { label: "Menu principal", skip: "Aller au contenu", privacy: "Confidentialité", support: "Assistance", language: "Langue", download: "Télécharger" },
    hero: {
      title: "Cliquez sur une ligne du PDF et écrivez",
      text: "Retype réunit un éditeur de PDF et l’historique du presse-papiers dans une seule app Mac. Corrigez ce que vous avez copié, puis collez-le où vous voulez.",
      button: "Télécharger dans le Mac App Store",
      note: "Gratuit pour commencer. macOS 13 ou version ultérieure.",
      alt: "Une facture ouverte dans Retype. Le curseur est dans le total, qui vient d’être modifié."
    },
    pdf: {
      title: "Ce que vous pouvez faire avec un PDF",
      items: [
        ["Modifier le texte", "Retype reprend la police, la taille et la couleur. Chaque étape s’annule avec ⌘Z."],
        ["Signer et annoter", "Ajoutez une signature, du surlignage, des dessins, des flèches, des images et votre propre texte."],
        ["Déplacer les images", "Déplacez, remplacez ou supprimez les images et les logos d’une page."],
        ["Lire une page numérisée", "Reconnaissez le texte d’une page numérisée, directement sur votre Mac."]
      ]
    },
    library: {
      title: "Tout ce que vous copiez, au même endroit",
      text: "Textes, liens, code, couleurs, images, PDF, vidéos et fichiers. Voyez ce que contient un élément avant de le coller et épinglez ce qui vous sert souvent.",
      alt: "La fenêtre de Retype : les types à gauche, les copies au milieu, l’image choisie à droite."
    },
    panel: {
      title: "Retrouvez tout sans la souris",
      text: "Appuyez sur ⌘⇧V dans n’importe quelle app, tapez un mot, puis Retour. Vous pouvez aussi mettre plusieurs éléments à la file et les coller dans l’ordre.",
      alt: "Le Panneau rapide. On cherche « facture » et l’aperçu montre la facture."
    },
    image: {
      title: "Flèches, numéros et flou",
      text: "Recadrez une capture d’écran, montrez l’essentiel et floutez ce que personne ne doit voir. Le résultat est dans le presse-papiers, l’original reste.",
      alt: "Une capture d’écran avec des numéros, une flèche et des adresses floutées."
    },
    video: {
      title: "Raccourcissez une vidéo, montrez l’essentiel",
      text: "Raccourcissez-la, recadrez-la, et placez flèches, texte ou flou exactement où il faut.",
      alt: "Une vidéo d’un lac avec un titre et une flèche. En dessous, la partie conservée est marquée."
    },
    privacy: {
      title: "Tout reste sur votre Mac",
      points: [
        "Pas de compte, pas de cloud, pas de suivi.",
        "Ce que les gestionnaires de mots de passe marquent comme privé n’est pas enregistré.",
        "Les mots de passe, clés et numéros de carte sont masqués avant l’enregistrement.",
        "Retype fonctionne sans autorisation particulière. macOS n’en demande une que si vous voulez que Retype appuie sur ⌘V à votre place."
      ],
      link: "Lire la politique de confidentialité (en anglais)"
    },
    plans: {
      title: "Commencez gratuitement, achetez Pro une seule fois",
      free: "Gratuit",
      freeItems: ["Les 25 derniers éléments", "La recherche, les Sessions et les six thèmes", "3 éléments épinglés et 1 texte enregistré", "3 modifications enregistrées de PDF, 3 d’images et 3 de vidéos"],
      pro: "Retype Pro, sans abonnement",
      proItems: ["Historique sans limite", "Épingles, modifications et textes enregistrés illimités", "Filtres par type et Mode privé", "Jusqu’à 100 règles pour les apps et les sites web"]
    },
    questions: {
      title: "Questions",
      items: [
        ["Retype peut-il modifier tous les PDF ?", "Non. Certains sont protégés ou signés, d’autres sont construits de telle façon qu’une modification les abîmerait. Retype vous le dit et n’y touche pas. Un PDF peut peser jusqu’à 250 Mo et, dans un long document, vous pouvez modifier les 80 premières pages."],
        ["Retype envoie-t-il ce que je copie ?", "Non. Tout ce que vous copiez et modifiez reste sur votre Mac. Retype n’a ni serveur ni compte. Votre navigateur ou votre app de messagerie ne s’ouvrent que si vous cliquez sur un lien vers notre site ou l’assistance, et aucun élément n’est jamais joint. Apple gère les achats."],
        ["Retype peut-il coller à ma place ?", "Oui, si vous le souhaitez. Choisir un élément le copie, et vous appuyez sur ⌘V là où vous en avez besoin. Activez « Coller automatiquement » et Retype appuie sur ⌘V pour vous. macOS ne le permet qu’avec votre autorisation, demandée une seule fois. Tout le reste fonctionne sans elle."],
        ["Que devient l’original quand je modifie ?", "Il reste. « Terminé » enregistre votre modification comme nouvel élément, la copie et ferme l’éditeur. Pour changer l’original, choisissez « Remplacer l’original » dans le menu à côté de « Terminé »."],
        ["Puis-je déplacer mon historique vers un autre Mac ?", "Oui. Exportez tous les éléments dans Réglages → Sauvegardes, transférez le fichier par AirDrop ou sur un disque, puis importez-le sur l’autre Mac. La version gratuite importe les 25 plus récents, Pro les importe tous."],
        ["Est-ce l’app qui s’appelait Kept ?", "Oui. À partir de la version 3.0, Kept s’appelle Retype. C’est la même app, avec un nouveau nom et une nouvelle apparence. Mettez-la à jour dans l’App Store : vos éléments, vos réglages et Pro sont toujours là."]
      ]
    },
    end: { title: "Copiez. Corrigez. Collez." },
    footer: { label: "Plus", terms: "Conditions d’utilisation", contact: "Contact" }
  },
  es: {
    meta: {
      title: "Retype – Editor de PDF e historial del portapapeles para Mac",
      description: "Haz clic en una línea del PDF y escribe. Firma y anota PDF, capturas y vídeos, y encuentra todo lo que has copiado. Todo se queda en tu Mac."
    },
    nav: { label: "Menú principal", skip: "Ir al contenido", privacy: "Privacidad", support: "Soporte", language: "Idioma", download: "Descargar" },
    hero: {
      title: "Haz clic en una línea del PDF y escribe",
      text: "Retype reúne un editor de PDF y el historial del portapapeles en una sola app para Mac. Corrige lo que has copiado y pégalo donde lo necesites.",
      button: "Descargar en el Mac App Store",
      note: "Empieza gratis. Requiere macOS 13 o posterior.",
      alt: "Una factura abierta en Retype. El cursor está en el total, que se acaba de cambiar."
    },
    pdf: {
      title: "Qué puedes hacer con un PDF",
      items: [
        ["Editar el texto", "Retype usa la misma fuente, tamaño y color. Deshaz cada paso con ⌘Z."],
        ["Firmar y anotar", "Añade una firma, resaltados, dibujos, flechas, imágenes y tu propio texto."],
        ["Mover imágenes", "Mueve, reemplaza o elimina las imágenes y los logotipos de una página."],
        ["Leer un escaneo", "Reconoce el texto de una página escaneada en tu propio Mac."]
      ]
    },
    library: {
      title: "Todo lo que copias, en un solo lugar",
      text: "Textos, enlaces, código, colores, imágenes, PDF, vídeos y archivos. Mira qué hay en un elemento antes de pegarlo y fija lo que usas a menudo.",
      alt: "La ventana de Retype: los tipos a la izquierda, las copias en el centro y la imagen elegida a la derecha."
    },
    panel: {
      title: "Encuéntralo sin tocar el ratón",
      text: "Pulsa ⌘⇧V en cualquier app, escribe una palabra y pulsa Retorno. También puedes poner varios elementos en la cola y pegarlos en orden.",
      alt: "El Panel rápido. Se busca «factura» y la vista previa muestra la factura."
    },
    image: {
      title: "Flechas, números y desenfoque",
      text: "Recorta una captura, señala lo importante y desenfoca lo que nadie debe ver. El resultado queda en el portapapeles y el original se conserva.",
      alt: "Una captura con números, una flecha y direcciones desenfocadas."
    },
    video: {
      title: "Acorta un vídeo y señala lo importante",
      text: "Acórtalo, recórtalo y pon flechas, texto o desenfoque justo donde hacen falta.",
      alt: "Un vídeo de un lago con un título y una flecha. Debajo está marcada la parte que se conserva."
    },
    privacy: {
      title: "Todo se queda en tu Mac",
      points: [
        "Sin cuenta, sin nube, sin rastreo.",
        "Lo que los gestores de contraseñas marcan como privado no se guarda.",
        "Las contraseñas, claves y números de tarjeta se ocultan antes de guardar la copia.",
        "Retype funciona sin permisos especiales. macOS solo pregunta si quieres que Retype pulse ⌘V por ti."
      ],
      link: "Leer la política de privacidad (en inglés)"
    },
    plans: {
      title: "Empieza gratis, compra Pro una sola vez",
      free: "Gratis",
      freeItems: ["Los últimos 25 elementos", "Búsqueda, Sesiones y los seis temas", "3 elementos fijados y 1 texto guardado", "3 ediciones guardadas de PDF, 3 de imagen y 3 de vídeo"],
      pro: "Retype Pro, sin suscripción",
      proItems: ["Historial sin límite", "Elementos fijados, ediciones y textos guardados ilimitados", "Filtros por tipo y Modo privado", "Hasta 100 reglas de apps y sitios web"]
    },
    questions: {
      title: "Preguntas",
      items: [
        ["¿Puede Retype editar cualquier PDF?", "No. Algunos están protegidos o firmados, y otros están hechos de tal forma que un cambio los dañaría. Retype te lo dice y no toca esas partes. Un PDF puede ocupar hasta 250 MB y, en uno largo, puedes editar las primeras 80 páginas."],
        ["¿Retype sube lo que copio?", "No. Todo lo que copias y editas se queda en tu Mac. Retype no tiene servidores ni cuentas. Tu navegador o tu app de correo solo se abren cuando haces clic en un enlace a nuestro sitio web o a soporte, y nunca se adjuntan elementos. Apple gestiona las compras."],
        ["¿Puede Retype pegar por mí?", "Sí, si quieres. Al elegir un elemento se copia, y tú pulsas ⌘V donde lo necesites. Activa «Pegar automáticamente» y Retype pulsará ⌘V por ti. macOS solo lo permite con tu permiso y lo pide una vez. Todo lo demás funciona sin él."],
        ["¿Qué pasa con el original cuando edito?", "Se conserva. «Listo» guarda tu edición como un elemento nuevo, la copia y cierra el editor. Si prefieres cambiar el original, elige «Reemplazar original» en el menú junto a «Listo»."],
        ["¿Puedo mover mi historial a otro Mac?", "Sí. Exporta todos los elementos en Ajustes → Copias de seguridad, pasa el archivo por AirDrop o en un disco e impórtalo en el otro Mac. Gratis importa los 25 más recientes; Pro, todos."],
        ["¿Es la app que se llamaba Kept?", "Sí. A partir de la versión 3.0, Kept se llama Retype. Es la misma app con un nombre y un aspecto nuevos. Actualízala en el App Store: tus elementos, tus ajustes y Pro siguen ahí."]
      ]
    },
    end: { title: "Copia. Corrige. Pega." },
    footer: { label: "Más", terms: "Términos de uso", contact: "Contacto" }
  },
  "pt-BR": {
    meta: {
      title: "Retype – Editor de PDF e histórico da área de transferência para Mac",
      description: "Clique em uma linha do PDF e digite. Assine e anote PDFs, capturas e vídeos, e encontre tudo o que você copiou. Tudo fica no seu Mac."
    },
    nav: { label: "Menu principal", skip: "Ir para o conteúdo", privacy: "Privacidade", support: "Suporte", language: "Idioma", download: "Baixar" },
    hero: {
      title: "Clique em uma linha do PDF e digite",
      text: "O Retype reúne um editor de PDF e o histórico da área de transferência em um só app para Mac. Corrija o que você copiou e cole onde precisar.",
      button: "Baixar na Mac App Store",
      note: "Comece grátis. Requer macOS 13 ou posterior.",
      alt: "Uma fatura aberta no Retype. O cursor está no total, que acabou de ser alterado."
    },
    pdf: {
      title: "O que você pode fazer com um PDF",
      items: [
        ["Editar o texto", "O Retype usa a mesma fonte, tamanho e cor. Desfaça cada passo com ⌘Z."],
        ["Assinar e anotar", "Adicione uma assinatura, destaques, desenhos, setas, imagens e seu próprio texto."],
        ["Mover imagens", "Mova, substitua ou remova as imagens e os logotipos de uma página."],
        ["Ler uma digitalização", "Reconheça o texto de uma página digitalizada no próprio Mac."]
      ]
    },
    library: {
      title: "Tudo o que você copia, em um só lugar",
      text: "Textos, links, código, cores, imagens, PDFs, vídeos e arquivos. Veja o que há em um item antes de colar e fixe o que você usa sempre.",
      alt: "A janela do Retype: tipos à esquerda, cópias no meio e a imagem escolhida à direita."
    },
    panel: {
      title: "Encontre sem usar o mouse",
      text: "Pressione ⌘⇧V em qualquer app, digite uma palavra e pressione Return. Você também pode pôr vários itens na fila e colar em ordem.",
      alt: "O Painel rápido. A busca é por “fatura” e a prévia mostra a fatura."
    },
    image: {
      title: "Setas, números e desfoque",
      text: "Corte uma captura, aponte o que importa e desfoque o que ninguém deve ver. O resultado fica na área de transferência e o original continua lá.",
      alt: "Uma captura de tela com números, uma seta e endereços desfocados."
    },
    video: {
      title: "Encurte um vídeo e mostre o que importa",
      text: "Encurte, corte e ponha setas, texto ou desfoque exatamente onde precisar.",
      alt: "Um vídeo de um lago com um título e uma seta. Abaixo, a parte que fica está marcada."
    },
    privacy: {
      title: "Tudo fica no seu Mac",
      points: [
        "Sem conta, sem nuvem, sem rastreamento.",
        "O que os gerenciadores de senhas marcam como privado não é salvo.",
        "Senhas, chaves e números de cartão são ocultados antes de salvar.",
        "O Retype funciona sem permissões especiais. O macOS só pergunta se você quiser que o Retype pressione ⌘V por você."
      ],
      link: "Ler a política de privacidade (em inglês)"
    },
    plans: {
      title: "Comece grátis, compre o Pro uma única vez",
      free: "Grátis",
      freeItems: ["Os últimos 25 itens", "Busca, Sessões e os seis temas", "3 itens fixados e 1 texto salvo", "3 edições salvas de PDF, 3 de imagem e 3 de vídeo"],
      pro: "Retype Pro, sem assinatura",
      proItems: ["Histórico sem limite", "Itens fixados, edições e textos salvos ilimitados", "Filtros por tipo e Modo privado", "Até 100 regras de apps e sites"]
    },
    questions: {
      title: "Perguntas",
      items: [
        ["O Retype edita qualquer PDF?", "Não. Alguns são protegidos ou assinados, outros são feitos de um jeito que uma mudança causaria danos. O Retype avisa e não mexe nessas partes. Um PDF pode ter até 250 MB e, em um documento longo, você pode editar as primeiras 80 páginas."],
        ["O Retype envia o que eu copio?", "Não. Tudo o que você copia e edita fica no seu Mac. O Retype não tem servidor nem conta. Seu navegador ou app de e-mail só abre quando você clica em um link para nosso site ou para o suporte, e nenhum item é anexado. A Apple cuida das compras."],
        ["O Retype pode colar por mim?", "Sim, se você quiser. Escolher um item o copia, e você pressiona ⌘V onde precisar. Ative “Colar automaticamente” e o Retype pressiona ⌘V por você. O macOS só permite isso com sua permissão e pergunta uma vez. Todo o resto funciona sem ela."],
        ["O que acontece com o original quando edito?", "Ele continua lá. “Concluído” salva sua edição como um novo item, copia e fecha o editor. Para mudar o original, escolha “Substituir original” no menu ao lado de “Concluído”."],
        ["Posso mover meu histórico para outro Mac?", "Sim. Exporte todos os itens em Ajustes → Backups, leve o arquivo por AirDrop ou em um disco e importe-o no outro Mac. A versão grátis importa os 25 mais recentes; o Pro, todos."],
        ["Este é o app que se chamava Kept?", "Sim. A partir da versão 3.0, o Kept se chama Retype. É o mesmo app, com nome e visual novos. Atualize-o na App Store: seus itens, seus ajustes e o Pro continuam lá."]
      ]
    },
    end: { title: "Copie. Corrija. Cole." },
    footer: { label: "Mais", terms: "Termos de uso", contact: "Contato" }
  },
  ja: {
    meta: {
      title: "Retype – Mac用PDFエディタとクリップボード履歴",
      description: "PDFの行をクリックして、そのまま入力。PDFへの署名や書き込み、スクリーンショットやビデオの編集、コピー履歴の検索まで、すべてMacの中で。"
    },
    nav: { label: "メインメニュー", skip: "本文へ移動", privacy: "プライバシー", support: "サポート", language: "言語", download: "入手" },
    hero: {
      title: "PDFの行をクリックして、そのまま入力",
      text: "Retypeは、PDFエディタとクリップボード履歴をひとつにしたMacアプリです。コピーしたものを直して、必要な場所にペーストできます。",
      button: "Mac App Storeで入手",
      note: "無料で始められます。macOS 13以降が必要です。",
      alt: "Retypeで開いた請求書。変更したばかりの合計にカーソルがあります。"
    },
    pdf: {
      title: "PDFでできること",
      items: [
        ["文字を編集", "フォント、サイズ、色はRetypeが合わせます。操作は⌘Zで取り消せます。"],
        ["署名と書き込み", "署名、ハイライト、手書き、矢印、画像、テキストを追加できます。"],
        ["画像を動かす", "ページ上の画像やロゴを移動、差し替え、削除できます。"],
        ["スキャンを読み取る", "スキャンしたページの文字を、Macの中で認識します。"]
      ]
    },
    library: {
      title: "コピーしたものを、ひとつの場所に",
      text: "テキスト、リンク、コード、カラー、画像、PDF、ビデオ、ファイル。ペーストする前に中身を確認でき、よく使う項目はピン留めできます。",
      alt: "Retypeのウィンドウ。左に種類、中央にコピーした項目、右に選んだ画像。"
    },
    panel: {
      title: "マウスを使わずに見つける",
      text: "どのアプリでも⌘⇧Vを押して言葉を入力し、Returnキーを押すだけ。複数の項目をキューに入れて、順番にペーストすることもできます。",
      alt: "クイックパネル。「請求書」で検索し、プレビューに請求書が表示されています。"
    },
    image: {
      title: "矢印、番号、ぼかし",
      text: "スクリーンショットを切り抜き、大事なところを示し、見せたくない部分をぼかせます。結果はクリップボードに入り、元の画像は残ります。",
      alt: "番号、矢印、ぼかしたアドレスのあるスクリーンショット。"
    },
    video: {
      title: "ビデオを短くして、要点を示す",
      text: "長さを調整し、切り抜き、必要な場面に矢印、テキスト、ぼかしを入れられます。",
      alt: "タイトルと矢印を入れた湖のビデオ。下に、残す部分が示されています。"
    },
    privacy: {
      title: "すべて、このMacの中に",
      points: [
        "アカウント、クラウド、トラッキングはありません。",
        "パスワード管理アプリが非公開とした内容は保存しません。",
        "パスワード、キー、カード番号は保存前に伏せられます。",
        "特別な許可なしで使えます。macOSが確認するのは、⌘VをRetypeに任せたいときだけです。"
      ],
      link: "プライバシーポリシーを読む（英語）"
    },
    plans: {
      title: "無料で始めて、Proは一度だけの購入",
      free: "無料版",
      freeItems: ["最新25件の履歴", "検索、セッション、6つのテーマすべて", "ピン留め3件、保存済みテキスト1件", "PDF・画像・ビデオの編集の保存が各3回"],
      pro: "Retype Pro（サブスクリプションなし）",
      proItems: ["履歴の上限なし", "ピン留め、編集、保存済みテキストの上限なし", "種類での絞り込みとプライベートモード", "アプリとウェブサイトのルール（最大100件）"]
    },
    questions: {
      title: "よくある質問",
      items: [
        ["どんなPDFでも編集できますか？", "いいえ。保護や電子署名のあるもの、変更すると壊れてしまう構造のものがあります。その場合はRetypeがお知らせし、その部分には手を加えません。PDFは250MBまで、長い文書では最初の80ページを編集できます。"],
        ["コピーした内容はアップロードされますか？", "いいえ。コピーや編集した内容は、すべてお使いのMacの中に残ります。Retypeにはサーバーもアカウントもありません。ブラウザやメールアプリが開くのは、ウェブサイトやサポートへのリンクをクリックしたときだけで、項目が添付されることはありません。購入の処理はAppleが行います。"],
        ["自動でペーストできますか？", "はい、設定すればできます。項目を選ぶとコピーされるので、必要な場所で⌘Vを押します。「自動でペースト」をオンにすると、⌘VもRetypeが押します。これにはmacOSの許可が必要で、確認は一度だけです。許可しなくても、ほかの機能はすべて使えます。"],
        ["編集すると元の項目はどうなりますか？", "そのまま残ります。「完了」を押すと、編集した内容が新しい項目として保存・コピーされ、エディタが閉じます。元の項目を変更するには、「完了」の横のメニューから「元の項目を置き換える」を選んでください。"],
        ["履歴を別のMacに移せますか？", "はい。設定 → バックアップですべての項目を書き出し、AirDropや外付けドライブでファイルを移して、別のMacで読み込んでください。無料版では最新の25項目、Proではすべてを読み込めます。"],
        ["以前の「Kept」と同じアプリですか？", "はい。バージョン3.0から、Keptの名前がRetypeに変わりました。名前と見た目が新しくなった、同じアプリです。App Storeでアップデートしても、保存した項目、設定、購入済みのProはそのまま残ります。"]
      ]
    },
    end: { title: "コピーして、直して、ペースト。" },
    footer: { label: "その他", terms: "利用規約", contact: "お問い合わせ" }
  }
};
