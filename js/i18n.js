/* =========================================================================
   NotchSpot · Internacionalización nativa (ES / EN / FR / PT-BR)
   Traducción curada sin dependencias ni servicios externos (CSP 'self').
   Conserva el español original en WeakMap para alternar sin pérdida.
   ========================================================================= */
(function () {
  "use strict";

  var STORAGE_KEY = "ns-lang";
  var SUPPORTED = ["es", "en", "fr", "pt-BR"];
  var LOCALES = {
    es: { code: "ES", label: "Español", tag: "es", video: "es" },
    en: { code: "EN", label: "English", tag: "en", video: "en" },
    fr: { code: "FR", label: "Français", tag: "fr", video: "fr" },
    "pt-BR": { code: "PT", label: "Português", tag: "pt-BR", video: "pt" }
  };

  /* [es, en, fr, pt-BR] */
  var ROWS = [
    /* Títulos y descripciones */
    ["NotchSpot · Tu cámara frontal, convertida en isla", "NotchSpot · Your front camera, turned into an island", "NotchSpot · Votre caméra frontale, transformée en îlot", "NotchSpot · Sua câmera frontal, transformada em ilha"],
    ["Cómo instalar NotchSpot · Guía paso a paso", "How to install NotchSpot · Step-by-step guide", "Comment installer NotchSpot · Guide étape par étape", "Como instalar o NotchSpot · Guia passo a passo"],
    ["Novedades · NotchSpot", "Changelog · NotchSpot", "Nouveautés · NotchSpot", "Novidades · NotchSpot"],
    ["Privacidad · NotchSpot", "Privacy · NotchSpot", "Confidentialité · NotchSpot", "Privacidade · NotchSpot"],
    ["Controla música, llamadas, temporizadores y notificaciones desde una isla interactiva alrededor de tu cámara frontal en Android. Gratis, sin anuncios y sin permiso de Internet.", "Control music, calls, timers and notifications from an interactive island around your Android front camera. Free, ad-free and without Internet permission.", "Contrôlez musique, appels, minuteurs et notifications depuis un îlot interactif autour de votre caméra frontale sur Android. Gratuit, sans pub et sans accès à Internet.", "Controle músicas, chamadas, temporizadores e notificações em uma ilha interativa ao redor da câmera frontal do Android. Grátis, sem anúncios e sem permissão de Internet."],
    ["Descarga, instala y deja configurada tu isla en Android paso a paso, desde el propio teléfono y con guía para Xiaomi e HyperOS.", "Download, install and set up your island on Android step by step, right on your phone, with a Xiaomi & HyperOS guide.", "Téléchargez, installez et configurez votre îlot sur Android étape par étape, directement sur votre téléphone, avec un guide Xiaomi et HyperOS.", "Baixe, instale e configure sua ilha no Android passo a passo, direto no celular, com guia para Xiaomi e HyperOS."],
    ["Historial de versiones de NotchSpot para Android: rendimiento, nuevas actividades en vivo, temas, estabilidad y edición Android 8.", "NotchSpot for Android release history: performance, new live activities, themes, stability and Android 8 Edition.", "Historique des versions de NotchSpot pour Android : performances, nouvelles activités en direct, thèmes, stabilité et édition Android 8.", "Histórico de versões do NotchSpot para Android: desempenho, novas atividades ao vivo, temas, estabilidade e Edição Android 8."],
    ["Política de privacidad clara y sin letra pequeña de NotchSpot y de este sitio: sin permiso de Internet, sin anuncios, sin cuentas y sin analíticas.", "Clear, plain-language privacy policy for NotchSpot and this website: no Internet permission, no ads, no accounts and no analytics.", "Politique de confidentialité claire et sans petits caractères pour NotchSpot et ce site : sans accès à Internet, sans pub, sans compte et sans suivi.", "Política de privacidade clara e sem letras miúdas do NotchSpot e deste site: sem permissão de Internet, sem anúncios, sem contas e sem rastreadores."],

    /* Navegación, cabecera, controles comunes y selector de idioma */
    ["Ir al contenido principal", "Skip to main content", "Aller au contenu principal", "Ir para o conteúdo principal"],
    ["NotchSpot, inicio", "NotchSpot, home", "NotchSpot, accueil", "NotchSpot, início"],
    ["Navegación principal", "Main navigation", "Navigation principale", "Navegação principal"],
    ["Qué hace", "Features", "Fonctionnalités", "O que faz"],
    ["Cómo instalar", "How to install", "Installation", "Como instalar"],
    ["Privacidad", "Privacy", "Confidentialité", "Privacidade"],
    ["Novedades", "Changelog", "Nouveautés", "Novidades"],
    ["Descargar", "Download", "Télécharger", "Baixar"],
    ["Contacto", "Contact", "Contact", "Contato"],
    ["Descargar para Android", "Download for Android", "Télécharger pour Android", "Baixar para Android"],
    ["Ver cómo se instala", "See how to install", "Voir l’installation", "Ver como instalar"],
    ["Cambiar a tema claro", "Switch to light theme", "Passer au thème clair", "Mudar para tema claro"],
    ["Cambiar a tema oscuro", "Switch to dark theme", "Passer au thème sombre", "Mudar para tema escuro"],
    ["Abrir menú", "Open menu", "Ouvrir le menu", "Abrir menu"],
    ["Cerrar menú", "Close menu", "Fermer le menu", "Fechar menu"],
    ["Menú móvil", "Mobile menu", "Menu mobile", "Menu móvel"],
    ["Abrir contacto", "Open contact", "Ouvrir le contact", "Abrir contato"],
    ["Cambiar idioma", "Change language", "Changer de langue", "Mudar idioma"],
    ["Seleccionar idioma", "Select language", "Choisir la langue", "Selecionar idioma"],
    ["Cerrar", "Close", "Fermer", "Fechar"],
    ["Arriba", "Top", "Haut", "Topo"],
    ["Volver arriba", "Back to top", "Retour en haut", "Voltar ao topo"],

    /* Vídeo Hero */
    ["Presentación en vídeo de NotchSpot", "NotchSpot showcase video", "Vidéo de présentation de NotchSpot", "Vídeo de apresentação do NotchSpot"],
    ["Activar audio", "Unmute audio", "Activer le son", "Ativar áudio"],
    ["Silenciar audio", "Mute audio", "Couper le son", "Silenciar áudio"],
    ["Audio activado", "Audio on", "Son activé", "Áudio ativado"],
    ["Pausar vídeo", "Pause video", "Mettre en pause", "Pausar vídeo"],
    ["Reproducir vídeo", "Play video", "Lire la vidéo", "Reproduzir vídeo"],
    ["La isla", "The island", "L’îlot", "A ilha"],

    /* Hero secundario (interactivo) */
    ["Versión", "Version", "Version", "Versão"],
    ["· Gratis · 6 idiomas", "· Free · 6 languages", "· Gratuit · 6 langues", "· Grátis · 6 idiomas"],
    ["Tu cámara frontal,", "Your front camera,", "Votre caméra frontale,", "Sua câmera frontal,"],
    ["convertida en isla.", "turned into an island.", "transformée en îlot.", "transformada em ilha."],
    ["Controla tu música, contesta llamadas, vigila temporizadores y responde mensajes desde una píldora viva alrededor del lente. Un toque la abre; un gesto la aparta.", "Control your music, answer calls, track timers and reply to messages from a living pill around your lens. Tap to expand; swipe to dismiss.", "Contrôlez votre musique, répondez aux appels, suivez vos minuteurs et répondez aux messages depuis une pilule vivante autour de l’objectif. Un geste l’ouvre ou l’écarte.", "Controle sua música, atenda chamadas, acompanhe temporizadores e responda mensagens em uma pílula viva ao redor da lente. Um toque abre; um gesto dispensa."],
    ["Datos clave de NotchSpot", "Key facts about NotchSpot", "Points clés de NotchSpot", "Dados principais do NotchSpot"],
    ["Sin permiso de Internet", "No Internet permission", "Sans accès à Internet", "Sem permissão de Internet"],
    ["Nada sale de tu teléfono", "Nothing leaves your phone", "Rien ne quitte votre téléphone", "Nada sai do seu celular"],
    ["· Sin anuncios", "· No ads", "· Sans publicité", "· Sem anúncios"],
    ["Sin cuentas ni rastreadores", "No accounts or trackers", "Sans compte ni traceur", "Sem contas nem rastreadores"],
    ["Android 11 o superior", "Android 11 or higher", "Android 11 ou supérieur", "Android 11 ou superior"],
    ["¿Android 8, 9 o 10? Usa la edición ligera", "Android 8, 9 or 10? Use the lightweight edition", "Android 8, 9 ou 10 ? Utilisez l’édition légère", "Android 8, 9 ou 10? Use a edição leve"],
    ["Lunes, 21 dic", "Monday, Dec 21", "Lundi 21 déc.", "Segunda, 21 dez"],
    ["ahora", "now", "à l’instant", "agora"],
    ["¿Nos vemos a las 8? Ya reservé en el sitio de siempre.", "See you at 8? Already booked our usual spot.", "On se retrouve à 20 h ? J’ai réservé à notre endroit habituel.", "Nos vemos às 20h? Já reservei no lugar de sempre."],
    ["Marcar como leído", "Mark as read", "Marquer comme lu", "Marcar como lida"],
    ["Responder", "Reply", "Répondre", "Responder"],
    ["Música", "Music", "Musique", "Música"],
    ["Mensaje", "Message", "Message", "Mensagem"],
    ["Temporizador", "Timer", "Minuteur", "Temporizador"],
    ["Reposo", "Idle", "Repos", "Repouso"],
    ["Probar estados de la isla", "Try island states", "Tester les états de l’îlot", "Testar estados da ilha"],
    ["Pausar la animación", "Pause animation", "Mettre l’animation en pause", "Pausar a animação"],
    ["Reproducir la animación", "Play animation", "Lire l’animation", "Reproduzir a animação"],
    ["Estados de la isla", "Island states", "États de l’îlot", "Estados da ilha"],
    ["Solo la cámara", "Camera only", "Caméra seule", "Só a câmera"],
    ["Nace desde la cámara", "Emerges from the camera", "Naît depuis la caméra", "Nasce da câmera"],
    ["Píldora en reposo", "Idle pill", "Pilule au repos", "Pílula em repouso"],
    ["Música sonando", "Music playing", "Musique en cours", "Música tocando"],
    ["Mensaje de Ana", "Message from Ana", "Message d’Ana", "Mensagem da Ana"],
    ["Vuelve a tu música", "Back to your music", "Retour à votre musique", "Volta para sua música"],
    ["Temporizador activo · 4:28", "Active timer · 4:28", "Minuteur actif · 4:28", "Temporizador ativo · 4:28"],
    ["Vuelve hacia la cámara", "Returns into the camera", "Retourne dans la caméra", "Retorna para a câmera"],
    ["Demostración interactiva de NotchSpot: la isla aparece desde la cámara frontal y muestra música, un mensaje de Ana y un temporizador", "Interactive NotchSpot demo: the island emerges from the front camera showing music, a message from Ana and a timer", "Démo interactive de NotchSpot : l’îlot apparaît depuis la caméra frontale et affiche musique, message d’Ana et minuteur", "Demonstração interativa do NotchSpot: a ilha surge da câmera frontal mostrando música, uma mensagem da Ana e um temporizador"],

    /* Funciones: Mírala en acción + 12 mosaicos bento */
    ["QUÉ HACE", "WHAT IT DOES", "CE QU’ELLE FAIT", "O QUE FAZ"],
    ["Todo lo que importa, sin salir de lo que haces", "Everything that matters, without leaving your app", "Tout ce qui compte, sans quitter votre écran", "Tudo o que importa, sem sair do que você faz"],
    ["La isla cambia de forma según lo que ocurre en tu teléfono. Tócala para desplegar la tarjeta, mantenla pulsada para abrir tus atajos o deslízala para apartarla.", "The island reshapes itself around what is happening on your phone. Tap to expand the card, long-press for quick actions or swipe it away.", "L’îlot s’adapte à ce qui se passe sur votre téléphone. Touchez-le pour ouvrir la carte, maintenez pour vos raccourcis ou glissez pour l’écarter.", "A ilha muda de forma conforme o que acontece no seu celular. Toque para expandir o cartão, segure para abrir atalhos ou deslize para dispensar."],
    ["Mírala en acción", "See it in action", "Voyez-la en action", "Veja em ação"],
    ["Desliza o toca una pestaña", "Swipe or tap a tab", "Glissez ou touchez un onglet", "Deslize ou toque em uma aba"],
    ["Recorrido por la isla", "Island walkthrough", "Visite de l’îlot", "Tour pela ilha"],
    ["Notificaciones", "Notifications", "Notifications", "Notificações"],
    ["Llamadas", "Calls", "Appels", "Chamadas"],
    ["Temporizadores", "Timers", "Minuteurs", "Temporizadores"],
    ["Panel rápido", "Quick panel", "Panneau rapide", "Painel rápido"],
    ["Cámara", "Camera", "Caméra", "Câmera"],
    ["Tu música, sin cambiar de app", "Your music, without switching apps", "Votre musique, sans changer d’app", "Sua música, sem trocar de app"],
    ["Carátula, controles y barra de progreso en un toque. El color nace de la portada y el visualizador late al ritmo de lo que suena.", "Album art, controls and progress bar in one tap. Colors adapt from the cover and the visualizer pulses to the beat.", "Pochette, commandes et barre de progression en un geste. Les couleurs naissent de la pochette et le visualiseur bat au rythme du son.", "Capa, controles e barra de progresso em um toque. As cores nascem da capa e o visualizador pulsa no ritmo da música."],
    ["Mensajes a la vista, nunca en medio", "Messages in view, never in the way", "Vos messages visibles, jamais gênants", "Mensagens à vista, nunca atrapalhando"],
    ["Asoman como una tarjeta limpia junto al lente. Responde al vuelo, toca una respuesta sugerida o desliza para cerrarla con opción de deshacer.", "They appear as a clean card by the lens. Reply on the spot, tap a quick reply or swipe to dismiss with undo.", "Ils apparaissent en carte épurée près de l’objectif. Répondez sur place, choisissez une réponse rapide ou glissez pour fermer avec annulation.", "Surgem como um cartão limpo ao lado da lente. Responda na hora, toque em uma resposta sugerida ou deslize para fechar com opção de desfazer."],
    ["Contesta sin tapar tu pantalla", "Answer without covering your screen", "Répondez sans masquer votre écran", "Atenda sem cobrir a tela"],
    ["Acepta o cuelga desde arriba y mira el tiempo de llamada en vivo. Funciona tanto en llamadas normales como por internet.", "Pick up or hang up from the top and see live call duration. Works with both regular and internet calls.", "Décrochez ou raccrochez depuis le haut et suivez la durée en direct. Fonctionne pour les appels classiques et par Internet.", "Atenda ou desligue lá de cima e veja a duração ao vivo. Funciona em chamadas comuns e pela internet."],
    ["Cuenta atrás, alarmas y agenda", "Countdowns, alarms & schedule", "Comptes à rebours, alarmes et agenda", "Contagem regressiva, alarmes e agenda"],
    ["Vigila tu temporizador, detén la alarma que suena o consulta tu próximo evento del calendario sin abrir ni una sola app.", "Keep an eye on your timer, stop a ringing alarm or check your next calendar event without opening a single app.", "Gardez un œil sur votre minuteur, arrêtez une alarme ou consultez votre prochain événement sans ouvrir d’application.", "Acompanhe seu temporizador, pare o alarme ou consulte seu próximo compromisso sem abrir nenhum app."],
    ["Atajos sin bajar la cortina", "Shortcuts without pulling the shade", "Raccourcis sans baisser le volet", "Atalhos sem puxar a barra"],
    ["Mantén pulsada la píldora en reposo para encender la linterna, silenciar el teléfono, ajustar el brillo o hacer una captura.", "Long-press the idle pill to toggle the flashlight, mute your phone, adjust brightness or take a screenshot.", "Maintenez la pilule au repos pour allumer la lampe, couper le son, régler la luminosité ou faire une capture.", "Segure a pílula em repouso para ligar a lanterna, silenciar o celular, ajustar o brilho ou fazer uma captura."],
    ["Entérate de quién abre tu cámara", "Know which app opens your camera", "Sachez quelle app ouvre votre caméra", "Saiba qual app abre sua câmera"],
    ["Cuando un app enciende la cámara frontal, sale una onda, un anillo fino rodea el lente por fuera de la zona de protección y la isla te dice qué app es. Los puntos verde y naranja avisan de cámara y micrófono.", "When an app activates the front camera, a ripple fires, a thin ring outlines the lens outside Android’s safe zone and the island names the app. Green and orange dots signal camera and mic use.", "Lorsqu’une app active la caméra frontale, une onde apparaît, un fin anneau entoure l’objectif et l’îlot indique le nom de l’app. Les points vert et orange signalent caméra et micro.", "Quando um app liga a câmera frontal, surge uma onda, um anel fino contorna a lente fora da zona de proteção e a ilha mostra qual app é. Os pontos verde e laranja avisam sobre câmera e microfone."],
    ["Tu próximo giro, siempre arriba", "Your next turn, always up top", "Votre prochain virage, toujours en haut", "Sua próxima curva, sempre no topo"],
    ["La siguiente maniobra y la distancia exacta flotan junto a la cámara mientras cambias de app.", "The next maneuver and exact distance float beside the camera even while you switch apps.", "La prochaine manœuvre et la distance exacte restent près de la caméra même en changeant d’application.", "A próxima manobra e a distância exata flutuam perto da câmera mesmo quando você troca de app."],
    ["Códigos de acceso en un solo toque", "Verification codes in a single tap", "Codes de vérification en un geste", "Códigos de verificação em um toque"],
    ["En cuanto llega un código de verificación, la isla lo separa del mensaje y te deja copiarlo al instante sin salir del formulario.", "As soon as a verification code arrives, the island extracts it from the message so you can copy it instantly without leaving your form.", "Dès qu’un code de vérification arrive, l’îlot l’isole du message pour le copier aussitôt sans quitter votre formulaire.", "Assim que chega um código de verificação, a ilha o separa da mensagem para você copiar na hora sem sair do formulário."],
    ["Ajústala al milímetro", "Fine-tune every millimeter", "Ajustez-la au millimètre", "Ajuste em cada milímetro"],
    ["Cambia tamaño, posición, colores, borde y animaciones de cada píldora. Elige entre Mocha × Drácula, claro, oscuro u OLED, y guarda tus perfiles.", "Customize size, position, colors, border and animations for each pill. Pick Mocha × Dracula, light, dark or OLED, and save profiles.", "Personnalisez taille, position, couleurs, bordure et animations de chaque pilule. Choisissez Mocha × Dracula, clair, sombre ou OLED, et sauvegardez vos profils.", "Altere tamanho, posição, cores, borda e animações de cada pílula. Escolha entre Mocha × Drácula, claro, escuro ou OLED, e salve seus perfis."],
    ["Avisos del sistema al instante", "System alerts at a glance", "Alertes système en un clin d’œil", "Avisos do sistema na hora"],
    ["Batería y carga, auriculares conectados, modo silencio, punto de acceso y descargas en curso.", "Battery and charging, connected earbuds, silent mode, hotspot and active downloads.", "Batterie et charge, écouteurs connectés, mode silencieux, partage de connexion et téléchargements.", "Bateria e carregamento, fones conectados, modo silencioso, roteador Wi-Fi e downloads em andamento."],
    ["Dos actividades en paralelo", "Two activities side by side", "Deux activités en parallèle", "Duas atividades ao mesmo tempo"],
    ["¿Música y temporizador a la vez? La isla se divide en dos burbujas y solo tienes que deslizar de lado para alternar.", "Music and a timer running together? The island splits into two bubbles—just swipe sideways to switch.", "Musique et minuteur en même temps ? L’îlot se divise en deux bulles et il suffit de glisser pour basculer.", "Música e temporizador juntos? A ilha se divide em duas bolhas e basta deslizar para o lado para alternar."],
    ["Desaparece cuando quieres foco", "Steps aside when you need focus", "Disparaît quand vous avez besoin de calme", "Some quando você precisa de foco"],
    ["Se oculta sola en juegos, vídeos a pantalla completa y las apps que elijas. En la pantalla de bloqueo viene desactivada por defecto.", "Hides automatically in games, full-screen videos and any apps you choose. Disabled on the lock screen by default.", "Se masque automatiquement dans les jeux, les vidéos plein écran et les apps choisies. Désactivée par défaut sur l’écran verrouillé.", "Oculta-se sozinha em jogos, vídeos em tela cheia e nos apps que você escolher. Na tela de bloqueio vem desativada por padrão."],

    /* Banda Hecha para tu pantalla */
    ["ADAPTADA A TU TELÉFONO", "TAILORED TO YOUR PHONE", "ADAPTÉE À VOTRE TÉLÉPHONE", "FEITA PARA A SUA TELA"],
    ["Tu pantalla", "Your screen", "Votre écran", "Sua tela"],
    ["Encaja en tu pantalla a la primera", "Fits your screen right away", "S’adapte à votre écran du premier coup", "Encaixa na sua tela de primeira"],
    ["Tanto si tu cámara es perforada como si tienes muesca o un Android con unos años, la isla se ajusta a tu hardware.", "Whether you have a punch-hole camera, a notch or an older Android phone, the island adapts to your hardware.", "Que vous ayez un poinçon, une encoche ou un Android plus ancien, l’îlot s’ajuste à votre matériel.", "Seja câmera furada, notch ou um Android mais antigo, a ilha se adapta ao seu aparelho."],
    ["Cámara perforada", "Punch-hole camera", "Caméra poinçon", "Câmera furada"],
    ["Se centra sola sobre el lente. Si prefieres afinarla a tu gusto, el asistente de calibración ajusta tamaño y posición paso a paso.", "Centers automatically around the lens. Want a tighter fit? The calibration wizard adjusts size and position step by step.", "Se centre automatiquement autour de l’objectif. L’assistant de calibrage permet ensuite d’affiner taille et position.", "Centraliza sozinha na lente. Se quiser refinar, o assistente de calibração ajusta tamanho e posição passo a passo."],
    ["Notch en U o en V", "U-notch or V-notch", "Encoche en U ou en V", "Notch em U ou em V"],
    ["Incluye un modo específico para pantallas con muesca que envuelve la forma exacta de tu notch sin taparlo.", "Includes a dedicated notch mode that wraps cleanly around your cutout without clipping it.", "Comprend un mode dédié aux écrans à encoche qui épouse exactement sa forme sans la masquer.", "Inclui um modo dedicado para telas com entalhe que acompanha o formato exato do seu notch."],
    ["Android 8, 9 y 10", "Android 8, 9 & 10", "Android 8, 9 et 10", "Android 8, 9 e 10"],
    ["Tiene una edición ligera dedicada para teléfonos anteriores a Android 11, con las funciones esenciales y solo 2,2 MB.", "Features a dedicated lightweight edition for phones below Android 11, with essential features in just 2.2 MB.", "Dispose d’une édition légère dédiée aux téléphones antérieurs à Android 11, avec l’essentiel en seulement 2,2 Mo.", "Conta com uma edição leve dedicada para celulares anteriores ao Android 11, com os recursos essenciais em apenas 2,2 MB."],

    /* Privacidad resumen (index) */
    ["PRIVACIDAD VERIFICABLE", "VERIFIABLE PRIVACY", "CONFIDENTIALITÉ VÉRIFIABLE", "PRIVACIDADE VERIFICÁVEL"],
    ["Tus notificaciones nunca salen de tu teléfono", "Your notifications never leave your phone", "Vos notifications ne quittent jamais votre téléphone", "Suas notificações nunca saem do seu celular"],
    ["NotchSpot no tiene permiso de Internet.", "NotchSpot has no Internet permission.", "NotchSpot ne possède pas l’autorisation Internet.", "O NotchSpot não tem permissão de Internet."],
    ["Es una barrera del propio sistema Android: el app no puede conectarse a ningún servidor ni enviar un solo dato fuera del teléfono. Sin cuentas, sin anuncios y sin estadísticas.", "It is enforced by Android itself: the app cannot connect to any server or send a single byte off your device. No accounts, no ads and no analytics.", "C’est une barrière imposée par Android : l’application ne peut joindre aucun serveur ni envoyer la moindre donnée. Sans compte, sans pub et sans statistiques.", "É uma barreira do próprio sistema Android: o app não pode se conectar a nenhum servidor nem enviar um único dado para fora do aparelho. Sem contas, sem anúncios e sem telemetria."],
    ["Todo ocurre en tu dispositivo. Tus ajustes y tu historial (si decides activarlo) se quedan en él, y tus copias de seguridad se guardan en la carpeta que tú elijas.", "Everything happens locally on your device. Your settings and history (if enabled) stay on your phone, and backups save to the folder you pick.", "Tout reste sur votre appareil. Vos réglages et votre historique (si activé) y demeurent, et vos sauvegardes vont dans le dossier de votre choix.", "Tudo acontece no seu aparelho. Seus ajustes e histórico (se você ativar) ficam nele, e os backups são salvos na pasta que você escolher."],
    ["Qué permisos pide y exactamente para qué", "Which permissions it requests and exactly why", "Quelles autorisations sont demandées et pourquoi", "Quais permissões pede e exatamente para quê"],
    ["Permiso", "Permission", "Autorisation", "Permissão"],
    ["Para qué sirve", "What it does", "À quoi elle sert", "Para que serve"],
    ["Tipo", "Type", "Type", "Tipo"],
    ["Accesibilidad", "Accessibility", "Accessibilité", "Acessibilidade"],
    ["Dibuja la isla sobre cualquier pantalla y detecta qué app está abierta para ocultarse en juegos, vídeos o las apps que elijas. No lee el contenido de tus apps.", "Draws the island over any screen and detects the foreground app to hide in games, videos or apps you choose. It never reads app content.", "Affiche l’îlot au-dessus des écrans et détecte l’app active pour se masquer dans les jeux, vidéos ou apps choisies. Ne lit jamais le contenu.", "Desenha a ilha sobre qualquer tela e identifica qual app está aberto para ocultar-se em jogos, vídeos ou apps escolhidos. Não lê o conteúdo dos seus apps."],
    ["Obligatorio", "Required", "Obligatoire", "Obrigatório"],
    ["Acceso a notificaciones", "Notification access", "Accès aux notifications", "Acesso a notificações"],
    ["Muestra en la isla tus avisos, música, llamadas, temporizadores y navegación paso a paso.", "Displays your alerts, music, calls, timers and turn-by-turn navigation inside the island.", "Affiche dans l’îlot vos alertes, musiques, appels, minuteurs et guidage étape par étape.", "Mostra na ilha seus avisos, música, chamadas, temporizadores e navegação curva a curva."],
    ["Sin restricciones de batería", "Unrestricted battery", "Batterie sans restriction", "Bateria sem restrições"],
    ["Evita que el sistema cierre la isla en segundo plano para ahorrar energía.", "Prevents the system from killing the island in the background to save power.", "Empêche le système de fermer l’îlot en arrière-plan pour économiser la batterie.", "Impede que o sistema feche a ilha em segundo plano para economizar bateria."],
    ["Recomendado", "Recommended", "Recommandé", "Recomendado"],
    ["Mostrar sobre otras apps", "Display over other apps", "Afficher par-dessus d’autres applis", "Sobrepor a outros apps"],
    ["Modo alternativo por si prefieres no activar Accesibilidad.", "Fallback display mode if you prefer not to enable Accessibility.", "Mode alternatif si vous préférez ne pas activer l’Accessibilité.", "Modo alternativo caso prefira não ativar a Acessibilidade."],
    ["Opcional", "Optional", "Optionnel", "Opcional"],
    ["Mantiene la notificación fija de «Protección máxima» para impedir cierres del sistema.", "Keeps the persistent “Max protection” notification active to prevent system kills.", "Maintient la notification permanente « Protection maximale » pour éviter les fermetures système.", "Mantém a notificação fixa de “Proteção máxima” para impedir encerramentos pelo sistema."],
    ["Micrófono", "Microphone", "Microphone", "Microfone"],
    ["Solo si activas el visualizador «al ritmo del audio»: Android lo requiere para leer el pulso de lo que suena. No graba ni guarda audio.", "Only if you turn on the audio-reactive visualizer: Android requires it to read the audio pulse. Never records or stores audio.", "Uniquement si vous activez le visualiseur au rythme du son : Android l’exige pour lire le rythme. N’enregistre jamais d’audio.", "Somente se você ativar o visualizador “no ritmo do áudio”: o Android exige para ler o pulso do som. Nunca grava nem salva áudio."],
    ["Calendario", "Calendar", "Calendrier", "Calendário"],
    ["Muestra tu próximo evento en la isla.", "Shows your upcoming calendar event in the island.", "Affiche votre prochain événement dans l’îlot.", "Mostra seu próximo evento do calendário na ilha."],
    ["Bluetooth", "Bluetooth", "Bluetooth", "Bluetooth"],
    ["Avisa al conectar tus auriculares y muestra su nivel de batería.", "Notifies you when earbuds connect and displays their battery level.", "Prévient à la connexion de vos écouteurs et affiche leur batterie.", "Avisa ao conectar seus fones e mostra o nível de bateria."],
    ["Modificar ajustes del sistema", "Modify system settings", "Modifier les paramètres système", "Modificar configurações do sistema"],
    ["Permite subir o bajar el brillo desde el panel rápido.", "Lets you raise or lower screen brightness from the quick panel.", "Permet d’ajuster la luminosité depuis le panneau rapide.", "Permite aumentar ou diminuir o brilho pelo painel rápido."],
    ["Permisos técnicos básicos", "Basic technical permissions", "Autorisations techniques de base", "Permissões técnicas básicas"],
    ["Arrancar al encender el teléfono, vibrar, leer el estado de red para el aviso de punto de acceso (sin acceso a Internet), listar apps para filtros y desinstalar de forma limpia.", "Start on boot, vibrate, check network state for hotspot alerts (without Internet access), list apps for filters and uninstall cleanly.", "Démarrer avec le téléphone, vibrer, lire l’état réseau pour le partage de connexion (sans Internet), lister les apps pour les filtres et désinstaller proprement.", "Iniciar ao ligar o celular, vibrar, ler o estado de rede para o aviso de roteador (sem acesso à Internet), listar apps para filtros e desinstalar de forma limpa."],
    ["Automáticos", "Automatic", "Automatiques", "Automáticas"],
    ["Leer la política de privacidad completa", "Read the full privacy policy", "Lire la politique de confidentialité complète", "Ler a política de privacidade completa"],

    /* Descarga directa */
    ["DESCARGA DIRECTA", "DIRECT DOWNLOAD", "TÉLÉCHARGEMENT DIRECT", "DOWNLOAD DIRETO"],
    ["Elige la edición para tu Android", "Pick the edition for your Android", "Choisissez l’édition pour votre Android", "Escolha a edição para o seu Android"],
    ["Descarga el archivo APK oficial firmado directamente desde esta página y comprueba su huella SHA-256 si quieres verificar que no ha sido modificado.", "Download the official signed APK straight from this page and check its SHA-256 hash to verify it has not been altered.", "Téléchargez l’APK officiel signé directement depuis cette page et vérifiez son empreinte SHA-256 pour confirmer son intégrité.", "Baixe o arquivo APK oficial assinado diretamente desta página e confira a assinatura SHA-256 para verificar que não foi alterado."],
    ["¿No sabes qué versión de Android tienes? Revisa", "Not sure which Android version you have? Check", "Vous ne connaissez pas votre version d’Android ? Ouvrez", "Não sabe qual versão do Android você usa? Veja em"],
    ["Ajustes → Información del teléfono → Versión de Android", "Settings → About phone → Android version", "Paramètres → À propos du téléphone → Version d’Android", "Configurações → Sobre o telefone → Versão do Android"],
    ["Para Android 11 o superior", "For Android 11 or higher", "Pour Android 11 ou supérieur", "Para Android 11 ou superior"],
    ["Recomendada para tu teléfono", "Recommended for your phone", "Recommandée pour votre téléphone", "Recomendada para o seu celular"],
    ["Descargar APK ·", "Download APK ·", "Télécharger l’APK ·", "Baixar APK ·"],
    ["Copiar", "Copy", "Copier", "Copiar"],
    ["Copiado", "Copied", "Copié", "Copiado"],
    ["Copiada", "Copied", "Copiée", "Copiada"],
    ["No se pudo copiar.", "Could not copy.", "Impossible de copier.", "Não foi possível copiar."],
    ["No se pudo copiar. Mantén pulsado el texto para seleccionarlo.", "Could not copy. Press and hold the text to select it.", "Impossible de copier. Maintenez le texte pour le sélectionner.", "Não foi possível copiar. Segure o texto para selecioná-lo."],
    ["· Edición Android 8", "· Android 8 Edition", "· Édition Android 8", "· Edição Android 8"],
    ["Edición Android 8", "Android 8 Edition", "Édition Android 8", "Edição Android 8"],
    ["Para Android 8, 9 y 10", "For Android 8, 9 & 10", "Pour Android 8, 9 et 10", "Para Android 8, 9 e 10"],
    ["¿Tu teléfono tiene Android 8, 9 o 10? Descarga esta edición ligera.", "Running Android 8, 9 or 10? Download this lightweight edition.", "Votre téléphone tourne sous Android 8, 9 ou 10 ? Prenez cette édition légère.", "Seu celular usa Android 8, 9 ou 10? Baixe esta edição leve."],
    ["Cómo verificar que el APK es auténtico", "How to verify the APK is authentic", "Comment vérifier l’authenticité de l’APK", "Como verificar se o APK é autêntico"],
    ["Cada archivo tiene una huella SHA-256 irrepetible. Si la de tu descarga coincide letra por letra con la de arriba, el archivo está intacto. Todas las versiones comparten el mismo certificado de firma (SHA-256", "Every file has a unique SHA-256 fingerprint. If your download matches character for character above, the file is intact. All releases share the same signing certificate (SHA-256", "Chaque fichier possède une empreinte SHA-256 unique. Si celle de votre téléchargement correspond exactement, le fichier est intact. Toutes les versions partagent le même certificat de signature (SHA-256", "Cada arquivo tem uma impressão digital SHA-256 única. Se a do seu download coincidir caractere por caractere com a de cima, o arquivo está intacto. Todas as versões compartilham o mesmo certificado de assinatura (SHA-256"],
    ["): Android solo permite actualizar encima si la firma es idéntica.", "): Android only allows updating in place when the signature matches.", ") : Android n’autorise la mise à jour par-dessus que si la signature est identique.", "): o Android só permite atualizar por cima quando a assinatura é idêntica."],
    ["¿Ya tienes NotchSpot? Instala la nueva versión encima de la anterior y conservarás todos tus ajustes.", "Already have NotchSpot? Install the new version right over the previous one to keep all your settings.", "Vous avez déjà NotchSpot ? Installez la nouvelle version par-dessus l’ancienne pour conserver tous vos réglages.", "Já tem o NotchSpot? Instale a nova versão por cima da anterior para manter todos os seus ajustes."],
    ["Escanéalo con tu teléfono Android", "Scan it with your Android phone", "Scannez-le avec votre téléphone Android", "Escaneie com o seu celular Android"],
    ["Código QR de descarga", "Download QR code", "Code QR de téléchargement", "QR code de download"],
    ["Código QR para abrir la descarga de NotchSpot en tu teléfono Android", "QR code to open the NotchSpot download on your Android phone", "Code QR pour ouvrir le téléchargement de NotchSpot sur votre Android", "QR code para abrir o download do NotchSpot no seu celular Android"],
    ["Estás en un ordenador: escanea el código QR con tu teléfono Android para abrir esta descarga al instante.", "You are on a computer: scan the QR code with your Android phone to open this download right away.", "Vous êtes sur ordinateur : scannez le code QR avec votre téléphone Android pour ouvrir ce téléchargement aussitôt.", "Você está em um computador: escaneie o QR code com seu celular Android para abrir este download na hora."],
    ["Tu teléfono usa una versión anterior a Android 8 y NotchSpot necesita Android 8 o superior.", "Your phone is running an Android version older than Android 8, and NotchSpot requires Android 8 or higher.", "Votre téléphone utilise une version antérieure à Android 8, et NotchSpot nécessite Android 8 ou supérieur.", "Seu celular usa uma versão anterior ao Android 8, e o NotchSpot precisa do Android 8 ou superior."],

    /* Instalar en 4 pasos (index) */
    ["INSTALACIÓN SIN RODEOS", "NO-FUSS INSTALLATION", "INSTALLATION SANS DÉTOUR", "INSTALAÇÃO SEM COMPLICAÇÃO"],
    ["Instalar", "Install", "Installer", "Instalar"],
    ["En marcha en 4 pasos, desde el teléfono", "Up and running in 4 steps, right on your phone", "Prêt en 4 étapes, directement sur votre téléphone", "Funcionando em 4 passos, direto no celular"],
    ["Como NotchSpot se descarga directamente y no desde una tienda, Android te mostrará un par de avisos de confirmación. Es el proceso habitual.", "Because NotchSpot is downloaded directly rather than from a store, Android will show a couple of confirmation prompts. That is completely normal.", "Comme NotchSpot est téléchargé directement hors boutique, Android affiche quelques invites de confirmation. C’est tout à fait normal.", "Como o NotchSpot é baixado diretamente e não por uma loja, o Android exibirá alguns avisos de confirmação. É o processo normal."],
    ["Descarga tu APK", "Download your APK", "Téléchargez votre APK", "Baixe o seu APK"],
    ["Si el navegador muestra el aviso habitual de archivo APK, toca", "If your browser shows the standard APK warning, tap", "Si le navigateur affiche l’avertissement habituel d’APK, touchez", "Se o navegador mostrar o aviso comum de arquivo APK, toque em"],
    ["Descargar de todos modos", "Download anyway", "Télécharger quand même", "Baixar mesmo assim"],
    ["Ábrelo y confirma la instalación", "Open it and confirm installation", "Ouvrez-le et confirmez l’installation", "Abra e confirme a instalação"],
    ["La primera vez, Android te pedirá activar", "The first time, Android will ask you to enable", "La première fois, Android vous demandera d’activer", "Na primeira vez, o Android pedirá para ativar"],
    ["Instalar apps desconocidas", "Install unknown apps", "Installer des applis inconnues", "Instalar apps desconhecidos"],
    ["para tu navegador o gestor de archivos. Actívalo, vuelve atrás y toca", "for your browser or file manager. Enable it, go back and tap", "pour votre navigateur ou gestionnaire de fichiers. Activez-le, revenez et touchez", "para seu navegador ou gerenciador de arquivos. Ative, volte e toque em"],
    ["Sigue «Primeros pasos» dentro del app", "Follow “First steps” inside the app", "Suivez « Premiers pas » dans l’application", "Siga “Primeiros passos” dentro do app"],
    ["El asistente te guía permiso por permiso. En Android 13 o superior, si aparece el aviso de", "The wizard guides you permission by permission. On Android 13 or higher, if you see the", "L’assistant vous guide autorisation par autorisation. Sous Android 13+, si l’alerte", "O assistente guia você permissão por permissão. No Android 13 ou superior, se aparecer o aviso de"],
    ["ajustes restringidos", "restricted settings", "paramètres restreints", "configurações restritas"],
    [", el propio app te señala exactamente qué opción activar.", "prompt, the app points you straight to the toggle to enable.", "apparaît, l’application indique exactement quelle option activer.", ", o próprio app mostra exatamente qual opção ativar."],
    ["¿Usas Xiaomi, Redmi o POCO?", "Using Xiaomi, Redmi or POCO?", "Vous utilisez Xiaomi, Redmi ou POCO ?", "Usa Xiaomi, Redmi ou POCO?"],
    ["Activa", "Enable", "Activez", "Ative"],
    ["Protección máxima", "Max protection", "Protection maximale", "Proteção máxima"],
    ["dentro de Permisos. NotchSpot incluye accesos directos para que HyperOS no la cierre en segundo plano.", "inside Permissions. NotchSpot includes direct shortcuts so HyperOS does not close it in the background.", "dans Autorisations. NotchSpot inclut des raccourcis dédiés pour éviter qu’HyperOS ne le ferme en arrière-plan.", "em Permissões. O NotchSpot inclui atalhos diretos para que o HyperOS não feche a ilha em segundo plano."],
    ["Abrir la guía completa y solución de problemas", "Open full guide & troubleshooting", "Ouvrir le guide complet et le dépannage", "Abrir o guia completo e solução de problemas"],

    /* Última versión (index) */
    ["ÚLTIMA VERSIÓN", "LATEST RELEASE", "DERNIÈRE VERSION", "ÚLTIMA VERSÃO"],
    ["Qué trae NotchSpot", "What’s new in NotchSpot", "Nouveautés de NotchSpot", "O que traz o NotchSpot"],
    ["21 de diciembre de 2026", "December 21, 2026", "21 décembre 2026", "21 de dezembro de 2026"],
    ["Más fluida, más ligera y más rápida al abrir", "Smoother, lighter and faster to open", "Plus fluide, plus légère et plus rapide à ouvrir", "Mais fluida, mais leve e mais rápida ao abrir"],
    ["Animaciones más fluidas con menos carga por fotograma, especialmente en teléfonos modestos.", "Smoother animations with lower per-frame load, especially noticeable on modest phones.", "Animations plus fluides avec moins de charge par image, surtout sur les téléphones modestes.", "Animações mais fluidas com menos carga por quadro, especialmente em celulares modestos."],
    ["Las fotos, iconos y colores de las notificaciones se procesan en segundo plano para que cada tarjeta abra sin tirones.", "Notification photos, icons and colors are processed in the background so every card opens without stutter.", "Les photos, icônes et couleurs des notifications sont traitées en arrière-plan pour ouvrir chaque carte sans saccade.", "Fotos, ícones e cores das notificações são processados em segundo plano para que cada cartão abra sem engasgos."],
    ["Las alarmas y el calendario se consultan solo cuando hace falta y se actualizan al momento ante cualquier cambio.", "Alarms and calendar are checked only when needed and update immediately on any change.", "Les alarmes et le calendrier ne sont consultés qu’au besoin et se mettent à jour instantanément.", "Alarmes e calendário são consultados só quando necessário e atualizam na hora diante de qualquer mudança."],
    ["Los ajustes se guardan sin frenar la pantalla y resisten cierres inesperados.", "Settings save without stalling the UI and survive unexpected kills.", "Les réglages sont enregistrés sans ralentir l’écran et résistent aux fermetures imprévues.", "Os ajustes são salvos sem travar a tela e resistem a encerramentos inesperados."],
    ["Ver el historial completo", "View full release history", "Voir tout l’historique", "Ver o histórico completo"],

    /* Preguntas frecuentes */
    ["DUDAS FRECUENTES", "FAQ", "QUESTIONS FRÉQUENTES", "DÚVIDAS FREQUENTES"],
    ["Dudas", "FAQ", "FAQ", "Dúvidas"],
    ["Respuestas claras antes de instalar", "Clear answers before you install", "Des réponses claires avant d’installer", "Respostas claras antes de instalar"],
    ["¿NotchSpot es gratis de verdad?", "Is NotchSpot really free?", "NotchSpot est-elle vraiment gratuite ?", "O NotchSpot é grátis de verdade?"],
    ["Sí. No incluye anuncios, suscripciones ni funciones bloqueadas tras pagos dentro del app.", "Yes. No ads, no subscriptions and no features locked behind in-app purchases.", "Oui. Sans publicité, sans abonnement ni fonctionnalité verrouillée derrière un paiement.", "Sim. Não tem anúncios, assinaturas nem funções bloqueadas por pagamentos dentro do app."],
    ["¿Puedo fiarme de instalar un APK fuera de una tienda?", "Can I trust installing an APK outside an app store?", "Puis-je faire confiance à un APK hors boutique ?", "Posso confiar em instalar um APK fora da loja?"],
    ["Descárgalo únicamente desde esta página y comprueba su huella SHA-256 si quieres asegurarte de que coincide al 100 %. Además, NotchSpot carece de permiso de Internet: Android le impide enviar datos fuera del teléfono.", "Download it only from this page and verify its SHA-256 hash to be 100% sure it matches. Plus, NotchSpot has no Internet permission—Android prevents it from sending any data off your phone.", "Téléchargez-le uniquement ici et vérifiez son empreinte SHA-256 pour être sûr à 100 %. De plus, NotchSpot n’a pas accès à Internet : Android l’empêche d’envoyer toute donnée.", "Baixe apenas desta página e confira a assinatura SHA-256 para ter 100% de certeza. Além disso, o NotchSpot não tem permissão de Internet: o Android impede o envio de dados."],
    ["¿Por qué Android muestra un aviso de seguridad al instalar?", "Why does Android show a security warning when installing?", "Pourquoi Android affiche-t-il un avertissement de sécurité ?", "Por que o Android mostra um aviso de segurança ao instalar?"],
    ["Android muestra ese aviso de forma automática con cualquier archivo APK descargado desde el navegador. Si lo bajaste desde aquí, confirma con", "Android displays that warning automatically for any APK downloaded from a browser. If you got it here, confirm with", "Android affiche automatiquement cet avertissement pour tout APK téléchargé depuis un navigateur. Si vous l’avez obtenu ici, confirmez avec", "O Android mostra esse aviso automaticamente para qualquer APK baixado pelo navegador. Se baixou daqui, confirme em"],
    ["Instalar de todos modos", "Install anyway", "Installer quand même", "Instalar mesmo assim"],
    ["¿NotchSpot lee o guarda mis mensajes?", "Does NotchSpot read or store my messages?", "NotchSpot lit-elle ou stocke-t-elle mes messages ?", "O NotchSpot lê ou guarda minhas mensagens?"],
    ["Lee las notificaciones únicamente para mostrarlas en la isla, igual que la barra de notificaciones del sistema. No envía ni guarda nada fuera de tu teléfono; el historial es opcional y permanece en tu dispositivo.", "It reads notifications solely to show them in the island, just like the system notification shade. Nothing is sent or stored off your phone; history is optional and stays local.", "Elle lit les notifications uniquement pour les afficher dans l’îlot, comme la barre système. Rien n’est envoyé ; l’historique est optionnel et reste local.", "Lê as notificações apenas para exibi-las na ilha, igual à barra do sistema. Não envia nem guarda nada fora do celular; o histórico é opcional e permanece no seu aparelho."],
    ["¿Para qué pide el permiso de Accesibilidad?", "Why does it request Accessibility permission?", "Pourquoi demande-t-elle l’autorisation d’Accessibilité ?", "Para que pede a permissão de Acessibilidade?"],
    ["Para dibujar la isla por encima de la barra de estado y saber cuándo abres un juego o un vídeo a pantalla completa y apartarse sola. No lee el contenido de tus apps.", "To draw the island above the status bar and detect when you open a game or full-screen video so it steps aside automatically. It never reads your app content.", "Pour dessiner l’îlot au-dessus de la barre d’état et savoir quand vous lancez un jeu ou une vidéo plein écran afin de s’effacer. Elle ne lit pas le contenu de vos apps.", "Para desenhar a ilha acima da barra de status e saber quando você abre um jogo ou vídeo em tela cheia para se ocultar sozinha. Não lê o conteúdo dos seus apps."],
    ["¿Consume mucha batería?", "Does it drain much battery?", "Consomme-t-elle beaucoup de batterie ?", "Consome muita bateria?"],
    ["No. Viene con el modo", "No. It comes with", "Non. Elle utilise le mode", "Não. Vem com o modo"],
    ["Eficiente", "Efficient", "Efficace", "Eficiente"],
    ["recomendado y detiene las animaciones cuando no hay actividad. Puedes revisar y ajustar su consumo en", "mode recommended and pauses animations when idle. You can inspect and tune usage under", "recommandé et suspend les animations au repos. Vous pouvez ajuster sa consommation dans", "recomendado e pausa as animações quando não há atividade. Você pode revisar e ajustar o consumo em"],
    ["Inicio → Batería", "Home → Battery", "Accueil → Batterie", "Início → Bateria"],
    ["¿Sirve para mi modelo de teléfono?", "Does it work on my phone model?", "Est-elle compatible avec mon téléphone ?", "Funciona no meu modelo de celular?"],
    ["Funciona en cualquier teléfono con Android 8 o superior, tanto con cámara perforada como con notch en U o en V. Está probada sobre todo en Xiaomi con HyperOS, y puedes calibrar tamaño y posición a tu pantalla.", "Works on any Android 8+ phone, whether punch-hole or U/V notch. Extensively tested on Xiaomi HyperOS, and you can calibrate size and position to your screen.", "Fonctionne sur tout téléphone Android 8+, avec poinçon ou encoche en U/V. Testée en priorité sur Xiaomi HyperOS, avec calibrage fin de taille et position.", "Funciona em qualquer celular com Android 8 ou superior, com câmera furada ou notch em U ou V. Testada especialmente em Xiaomi com HyperOS, com calibração de tamanho e posição."],
    ["La isla desaparece al rato. ¿Cómo lo evito?", "The island disappears after a while. How do I prevent it?", "L’îlot disparaît au bout d’un moment. Comment l’éviter ?", "A ilha desaparece depois de um tempo. Como evitar?"],
    ["Capas como HyperOS cierran apps en segundo plano de forma agresiva. Abre", "Skins like HyperOS aggressively kill background apps. Open", "Des surcouches comme HyperOS ferment agressivement les apps en arrière-plan. Ouvrez", "Interfaces como o HyperOS encerram apps em segundo plano de forma agressiva. Abra"],
    ["Permisos", "Permissions", "Autorisations", "Permissões"],
    ["en NotchSpot y sigue los cuatro pasos: batería sin restricciones, inicio automático, candado en Recientes y", "in NotchSpot and follow the four steps: unrestricted battery, autostart, lock in Recents and", "dans NotchSpot et suivez les quatre étapes : batterie sans restriction, démarrage automatique, cadenas dans Récents et", "no NotchSpot e siga os quatro passos: bateria sem restrições, início automático, cadeado em Recentes e"],
    ["¿Aparece en la pantalla de bloqueo?", "Does it appear on the lock screen?", "Apparaît-elle sur l’écran de verrouillage ?", "Aparece na tela de bloqueio?"],
    ["Por defecto viene apagada. Si la activas en", "It is off by default. If you enable it in", "Elle est désactivée par défaut. Si vous l’activez dans", "Por padrão vem desligada. Se ativar em"],
    ["Comportamiento", "Behavior", "Comportement", "Comportamento"],
    [", solo verás la isla: el panel rápido y el app nunca se abren sin desbloquear, y las notificaciones muestran únicamente el nombre del app.", ", you will only see the island: the quick panel and app never open while locked, and notifications show only the app name.", ", seul l’îlot apparaît : le panneau rapide et l’app restent verrouillés, et les notifications n’affichent que le nom de l’application.", ", você verá apenas a ilha: o painel rápido e o app nunca abrem sem desbloquear, e as notificações mostram apenas o nome do app."],
    ["¿Cómo actualizo a una versión nueva?", "How do I update to a new version?", "Comment mettre à jour vers une nouvelle version ?", "Como atualizo para uma nova versão?"],
    ["Descarga el nuevo APK desde esta página e instálalo encima: mantienes todos tus ajustes. Como NotchSpot no tiene acceso a Internet, no busca actualizaciones por su cuenta.", "Download the new APK from this page and install it over the old one—all your settings stay intact. Since NotchSpot has no Internet access, it never checks for updates on its own.", "Téléchargez le nouvel APK ici et installez-le par-dessus : tous vos réglages sont conservés. Sans accès à Internet, NotchSpot ne vérifie pas les mises à jour seule.", "Baixe o novo APK desta página e instale por cima: todos os seus ajustes são mantidos. Como o NotchSpot não tem acesso à Internet, ele não busca atualizações sozinho."],
    ["¿Puedo volver a una versión anterior?", "Can I downgrade to an older version?", "Puis-je revenir à une version précédente ?", "Posso voltar para uma versão anterior?"],
    ["Sí. Android no permite instalar una versión anterior sobre una nueva, así que primero guarda tus ajustes en", "Yes. Android does not allow installing an older version over a newer one, so first back up your settings in", "Oui. Android interdit d’installer une ancienne version par-dessus une plus récente ; sauvegardez d’abord vos réglages dans", "Sim. O Android não permite instalar uma versão anterior sobre uma mais nova, então salve seus ajustes primeiro em"],
    ["Copia de seguridad", "Backup", "Sauvegarde", "Backup"],
    [", desinstala, instala la versión anterior y restaura tu copia.", ", uninstall, install the older version and restore your backup.", ", désinstallez, installez l’ancienne version puis restaurez votre sauvegarde.", ", desinstale, instale a versão anterior e restaure seu backup."],
    ["¿Cuál es la mejor forma de desinstalarla?", "What is the cleanest way to uninstall it?", "Quelle est la meilleure façon de la désinstaller ?", "Qual é a melhor forma de desinstalar?"],
    ["Entra en", "Go to", "Allez dans", "Acesse"],
    ["Acerca de → Restaurar y desinstalar NotchSpot", "About → Restore and uninstall NotchSpot", "À propos → Restaurer et désinstaller NotchSpot", "Sobre → Restaurar e desinstalar NotchSpot"],
    [". Así devuelve primero las notificaciones flotantes de Android a su estado original antes de abrir el desinstalador.", ". That restores Android’s heads-up notifications to their original state before launching the uninstaller.", ". Cela rétablit d’abord les notifications flottantes d’Android avant d’ouvrir le désinstalleur.", ". Assim o app devolve primeiro as notificações flutuantes do Android ao estado original antes de abrir o desinstalador."],
    ["¿En qué idiomas está disponible?", "Which languages are supported?", "Quelles langues sont disponibles ?", "Em quais idiomas está disponível?"],
    ["Español, inglés, portugués, francés, italiano y alemán. Adopta el idioma del teléfono o el que elijas en", "Spanish, English, Portuguese, French, Italian and German. Follows your phone’s language or whichever you pick under", "Espagnol, anglais, portugais, français, italien et allemand. Suit la langue du téléphone ou celle choisie dans", "Espanhol, inglês, português, francês, italiano e alemão. Segue o idioma do celular ou o que você escolher em"],
    ["Apariencia → Idioma", "Appearance → Language", "Apparence → Langue", "Aparência → Idioma"],

    /* Pie y Hoja Contacto */
    ["· Gratis · Android 8 o superior", "· Free · Android 8 or higher", "· Gratuit · Android 8 ou supérieur", "· Grátis · Android 8 ou superior"],
    ["Gratis · Android 8+", "Free · Android 8+", "Gratuit · Android 8+", "Grátis · Android 8+"],
    ["Tu cámara frontal, convertida en isla.", "Your front camera, turned into an island.", "Votre caméra frontale, transformée en îlot.", "Sua câmera frontal, transformada em ilha."],
    ["Software libre · GPLv3", "Free software · GPLv3", "Logiciel libre · GPLv3", "Software livre · GPLv3"],
    ["Explorar", "Explore", "Explorer", "Explorar"],
    ["Verificar archivos SHA-256", "Verify SHA-256 files", "Vérifier les fichiers SHA-256", "Verificar arquivos SHA-256"],
    ["Creador", "Creator", "Créateur", "Criador"],
    ["Contacto:", "Contact:", "Contact :", "Contato:"],
    ["Contacto directo", "Direct contact", "Contact direct", "Contato direto"],
    ["Licencia GPLv3 y descargo de responsabilidad", "GPLv3 License & Legal Disclaimer", "Licence GPLv3 et clause de non-responsabilité", "Licença GPLv3 e isenção de responsabilidade"],
    ["Licencia de software libre (GNU GPLv3)", "Free software license (GNU GPLv3)", "Licence de logiciel libre (GNU GPLv3)", "Licença de software livre (GNU GPLv3)"],
    ["NotchSpot es software libre y se distribuye de forma gratuita bajo los términos de la Licencia Pública General de GNU, versión 3 (GNU GPLv3). Puedes usar, estudiar, compartir y modificar este software respetando las condiciones establecidas en dicha licencia.", "NotchSpot is free software distributed at no cost under the terms of the GNU General Public License, version 3 (GNU GPLv3). You may use, study, share and modify this software in accordance with that license.", "NotchSpot est un logiciel libre distribué gratuitement selon les termes de la licence publique générale GNU, version 3 (GNU GPLv3). Vous pouvez l’utiliser, l’étudier, le partager et le modifier dans le respect de cette licence.", "O NotchSpot é um software livre distribuído gratuitamente sob os termos da Licença Pública Geral GNU, versão 3 (GNU GPLv3). Você pode usar, estudar, compartilhar e modificar este software respeitando as condições dessa licença."],
    ["Descargo de responsabilidad («AS IS»)", "Disclaimer of liability (“AS IS”)", "Clause de non-responsabilité (« AS IS »)", "Isenção de responsabilidade (“AS IS”)"],
    ["Este software se proporciona gratuitamente «tal cual» («AS IS»), sin garantías de ningún tipo, expresas ni implícitas, incluidas las garantías de comerciabilidad, idoneidad para un propósito particular o ausencia de fallos. El usuario asume la totalidad del riesgo y de cualquier responsabilidad legal derivada de la descarga, instalación, uso o uso indebido del software; ni el autor ni posibles colaboradores serán responsables por daños directos, indirectos, incidentales, pérdida de datos o mal funcionamiento del dispositivo.", "This software is provided free of charge “AS IS”, without warranty of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose or freedom from defects. The user assumes all risk and full legal responsibility arising from downloading, installing, using or misusing the software; neither the author nor any contributors shall be liable for any direct, indirect, incidental or consequential damages, data loss or device malfunction.", "Ce logiciel est fourni gratuitement « tel quel » (« AS IS »), sans garantie d’aucune sorte, expresse ou implicite, y compris quant à sa qualité marchande, son adéquation à un usage particulier ou l’absence de défauts. L’utilisateur assume l’intégralité des risques et de toute responsabilité juridique liée au téléchargement, à l’installation, à l’utilisation ou à un usage abusif du logiciel ; ni l’auteur ni les contributeurs ne sauraient être tenus responsables de dommages directs, indirects, pertes de données ou dysfonctionnements.", "Este software é fornecido gratuitamente “no estado em que se encontra” (“AS IS”), sem garantias de qualquer tipo, expressas ou implícitas, incluindo garantias de comercialização, adequação a um fim específico ou ausência de falhas. O usuário assume integralmente todo risco e qualquer responsabilidade legal decorrente do download, instalação, uso ou uso indevido do software; nem o autor nem eventuais colaboradores serão responsáveis por danos diretos, indiretos, incidentais, perda de dados ou mau funcionamento do dispositivo."],
    ["Software libre bajo licencia GNU GPLv3 · Distribuido gratuitamente «AS IS».", "Free software under GNU GPLv3 · Distributed free of charge “AS IS”.", "Logiciel libre sous licence GNU GPLv3 · Distribué gratuitement « AS IS ».", "Software livre sob licença GNU GPLv3 · Distribuído gratuitamente “AS IS”."],
    ["NotchSpot no está afiliado a ningún fabricante de teléfonos. Android es una marca de Google LLC.", "NotchSpot is not affiliated with any phone manufacturer. Android is a trademark of Google LLC.", "NotchSpot n’est affilié à aucun fabricant de téléphones. Android est une marque de Google LLC.", "O NotchSpot não é afiliado a nenhum fabricante de celulares. Android é uma marca registrada da Google LLC."],
    ["Desarrollo y diseño de NotchSpot", "Design & development of NotchSpot", "Conception et développement de NotchSpot", "Design e desenvolvimento do NotchSpot"],
    ["¿Una idea o un fallo? Escríbeme:", "Got an idea or bug? Email me:", "Une idée ou un bug ? Écrivez-moi :", "Uma ideia ou um erro? Fale comigo:"],
    ["Abrir", "Open", "Ouvrir", "Abrir"],
    ["Firma SHA-256", "SHA-256 Signature", "Signature SHA-256", "Assinatura SHA-256"],
    ["Sin Internet", "No Internet", "Sans Internet", "Sem Internet"],
    ["Visitar el portafolio de gishikoDev (abre en una pestaña nueva)", "Visit gishikoDev portfolio (opens in a new tab)", "Visiter le portfolio de gishikoDev (nouvel onglet)", "Visitar o portfólio de gishikoDev (abre em nova aba)"],
    ["Copiar certificado SHA-256", "Copy SHA-256 certificate", "Copier le certificat SHA-256", "Copiar certificado SHA-256"],
    ["Copiar huella SHA-256 de NotchSpot 1.21.0 Android11+", "Copy NotchSpot 1.21.0 Android11+ SHA-256 hash", "Copier l’empreinte SHA-256 de NotchSpot 1.21.0 Android11+", "Copiar hash SHA-256 do NotchSpot 1.21.0 Android11+"],
    ["Copiar huella SHA-256 de NotchSpot 1.21.0 Android8+", "Copy NotchSpot 1.21.0 Android8+ SHA-256 hash", "Copier l’empreinte SHA-256 de NotchSpot 1.21.0 Android8+", "Copiar hash SHA-256 do NotchSpot 1.21.0 Android8+"],

    /* Página Instalar (/instalar/) */
    ["GUÍA DE INSTALACIÓN", "INSTALLATION GUIDE", "GUIDE D’INSTALLATION", "GUIA DE INSTALAÇÃO"],
    ["Instala y configura NotchSpot en minutos", "Install and set up NotchSpot in minutes", "Installez et configurez NotchSpot en quelques minutes", "Instale e configure o NotchSpot em minutos"],
    ["Todo el proceso se hace directamente en tu teléfono Android, sin cables ni ordenador.", "Everything happens right on your Android phone—no cables or computer needed.", "Tout se fait directement sur votre téléphone Android, sans câble ni ordinateur.", "Todo o processo é feito direto no seu celular Android, sem cabos nem computador."],
    ["Los avisos de Android son esperables.", "Android prompts are expected.", "Les alertes d’Android sont normales.", "Os avisos do Android são esperados."],
    ["Como el APK se descarga directamente de esta web y no de una tienda, el sistema te pedirá confirmar un par de veces. Sigue estos pasos y quedarás listo al primer intento.", "Because the APK is downloaded straight from this website instead of a store, Android will ask you to confirm a couple of times. Follow these steps and you will be set on the first try.", "Comme l’APK est téléchargé depuis ce site et non une boutique, le système demandera quelques confirmations. Suivez ces étapes pour réussir du premier coup.", "Como o APK é baixado direto deste site e não de uma loja, o sistema pedirá algumas confirmações. Siga estes passos para configurar de primeira."],
    ["Índice de la guía", "Guide table of contents", "Sommaire du guide", "Índice do guia"],
    ["En esta guía", "In this guide", "Dans ce guide", "Neste guia"],
    ["1. Elige tu edición", "1. Pick your edition", "1. Choisissez votre édition", "1. Escolha sua edição"],
    ["2. Descarga el APK", "2. Download the APK", "2. Téléchargez l’APK", "2. Baixe o APK"],
    ["3. Instálalo en el teléfono", "3. Install it on your phone", "3. Installez-le sur le téléphone", "3. Instale no celular"],
    ["4. Concede los permisos", "4. Grant permissions", "4. Accordez les autorisations", "4. Conceda as permissões"],
    ["5. Ajuste para Xiaomi e HyperOS", "5. Xiaomi & HyperOS setup", "5. Réglages Xiaomi et HyperOS", "5. Ajuste para Xiaomi e HyperOS"],
    ["6. Prueba y calibra la isla", "6. Test & calibrate the island", "6. Testez et calibrez l’îlot", "6. Teste e calibre a ilha"],
    ["7. Actualizar o desinstalar", "7. Update or uninstall", "7. Mettre à jour ou désinstaller", "7. Atualizar ou desinstalar"],
    ["8. Solución de problemas", "8. Troubleshooting", "8. Dépannage", "8. Solução de problemas"],
    ["Versión de tu Android", "Your Android version", "Votre version d’Android", "Versão do seu Android"],
    ["Edición recomendada", "Recommended edition", "Édition recommandée", "Edição recomendada"],
    ["Android 11, 12, 13, 14, 15 o superior", "Android 11, 12, 13, 14, 15 or higher", "Android 11, 12, 13, 14, 15 ou supérieur", "Android 11, 12, 13, 14, 15 ou superior"],
    ["(normal)", "(standard)", "(standard)", "(padrão)"],
    ["Android 8, 9 o 10", "Android 8, 9 or 10", "Android 8, 9 ou 10", "Android 8, 9 ou 10"],
    ["Android 7 o anterior", "Android 7 or earlier", "Android 7 ou antérieur", "Android 7 ou anterior"],
    ["No compatible", "Not supported", "Non compatible", "Não compatível"],
    ["Si no recuerdas tu versión, abre", "Not sure of your version? Open", "Si vous ne connaissez pas votre version, ouvrez", "Se não lembrar sua versão, abra"],
    ["Ajustes → Información del teléfono", "Settings → About phone", "Paramètres → À propos du téléphone", "Configurações → Sobre o telefone"],
    ["y busca", "and look for", "et cherchez", "e procure"],
    ["Versión de Android", "Android version", "Version d’Android", "Versão do Android"],
    ["(en Xiaomi, Redmi y POCO está en", "(on Xiaomi, Redmi and POCO it is under", "(sur Xiaomi, Redmi et POCO, allez dans", "(em Xiaomi, Redmi e POCO fica em"],
    ["Ajustes → Sobre el teléfono", "Settings → About phone", "Paramètres → À propos de l’appareil", "Configurações → Sobre o telefone"],
    ["Ir a descargar el APK", "Go to APK download", "Aller télécharger l’APK", "Ir para o download do APK"],
    ["Pulsa", "Tap", "Touchez", "Toque em"],
    ["Descargar APK", "Download APK", "Télécharger l’APK", "Baixar APK"],
    ["en la tarjeta que corresponda a tu versión de Android.", "on the card matching your Android version.", "sur la carte correspondant à votre version d’Android.", "no cartão correspondente à sua versão do Android."],
    ["Si el navegador avisa de que el archivo puede ser dañino, elige", "If the browser warns the file might be harmful, choose", "Si le navigateur indique que le fichier peut être dangereux, choisissez", "Se o navegador avisar que o arquivo pode ser nocivo, escolha"],
    [". Es un aviso genérico para cualquier APK.", ". It is a generic warning shown for any APK.", ". C’est un avertissement générique pour tout APK.", ". É um aviso genérico para qualquer APK."],
    ["Cuando termine, el archivo quedará listo en tu carpeta", "Once finished, the file will be ready in your", "Une fois terminé, le fichier sera prêt dans votre dossier", "Quando terminar, o arquivo ficará pronto na sua pasta"],
    ["Descargas", "Downloads", "Téléchargements", "Downloads"],
    ["¿Quieres verificar la autenticidad del archivo?", "Want to verify the file’s authenticity?", "Voulez-vous vérifier l’authenticité du fichier ?", "Quer verificar a autenticidade do arquivo?"],
    ["Compara la huella SHA-256 de tu descarga con la publicada en la sección de descarga. Puedes consultarla desde el propio teléfono con un gestor de archivos que muestre la suma SHA-256 en «Propiedades». Si coinciden carácter a carácter, el archivo es idéntico al original.", "Compare your download’s SHA-256 hash against the one published in the download section. You can inspect it right on your phone with any file manager that shows SHA-256 under Properties. If they match character for character, the file is genuine.", "Comparez l’empreinte SHA-256 de votre fichier à celle publiée dans la section de téléchargement, via un gestionnaire de fichiers affichant SHA-256 dans Propriétés. Si tout correspond, le fichier est authentique.", "Compare o hash SHA-256 do seu download com o publicado na seção de download usando um gerenciador de arquivos que exiba o SHA-256 em Propriedades. Se coincidirem caractere por caractere, o arquivo é idêntico ao original."],
    ["Toca la notificación de descarga completada, o entra en", "Tap the completed download notification, or open", "Touchez la notification de fin de téléchargement, ou ouvrez", "Toque na notificação de download concluído ou abra"],
    ["Archivos → Descargas", "Files → Downloads", "Fichiers → Téléchargements", "Arquivos → Downloads"],
    ["y abre", "and open", "et ouvrez", "e abra"],
    ["Si es tu primera vez instalando un APK, Android bloqueará la fuente por defecto. Toca", "If this is your first time installing an APK, Android blocks the source by default. Tap", "Si c’est votre première installation d’APK, Android bloque la source par défaut. Touchez", "Se for a primeira vez instalando um APK, o Android bloqueia a fonte por padrão. Toque em"],
    ["Ajustes", "Settings", "Paramètres", "Configurações"],
    [", activa", ", enable", ", activez", ", ative"],
    ["Permitir de esta fuente", "Allow from this source", "Autoriser cette source", "Permitir desta fonte"],
    ["(o", "(or", "(ou", "(ou"],
    [") y regresa atrás.", ") and go back.", ") puis revenez en arrière.", ") e volte."],
    ["Si aparece un aviso de seguridad indicando que el app no es conocida o sugiriendo analizarla, verifica que la bajaste desde esta página y toca", "If a security prompt mentions an unrecognized app or suggests scanning it, verify you downloaded it from this page and tap", "Si une alerte mentionne une app inconnue, vérifiez qu’elle provient de cette page puis touchez", "Se surgir um aviso indicando que o app é desconhecido, confirme que baixou desta página e toque em"],
    ["(en algunos modelos debes abrir primero", "(on some models, expand", "(sur certains modèles, ouvrez d’abord", "(em alguns modelos é preciso abrir antes"],
    ["Más detalles", "More details", "Plus de détails", "Mais detalhes"],
    ["En Xiaomi, Redmi y POCO puede mostrarse un análisis rápido del sistema; espera un momento y pulsa", "On Xiaomi, Redmi and POCO a quick system scan may appear; wait a moment and tap", "Sur Xiaomi, Redmi et POCO, une analyse rapide peut s’afficher ; patientez puis touchez", "Em Xiaomi, Redmi e POCO pode aparecer uma verificação rápida do sistema; aguarde e toque em"],
    ["Al terminar, toca", "When done, tap", "Une fois terminé, touchez", "Ao terminar, toque em"],
    ["Consejo:", "Tip:", "Conseil :", "Dica:"],
    ["usa el instalador nativo de Android (desde la notificación o la app Archivos). Otros instaladores de terceros pueden fallar con este formato.", "use Android’s native package installer (from the notification or Files app). Third-party installers may fail with this package.", "utilisez l’installeur natif d’Android (depuis la notification ou l’app Fichiers). Les installeurs tiers peuvent échouer.", "use o instalador nativo do Android (pela notificação ou pelo app Arquivos). Instaladores de terceiros podem falhar com este formato."],
    ["4. Concede los permisos en «Primeros pasos»", "4. Grant permissions in “First steps”", "4. Accordez les autorisations dans « Premiers pas »", "4. Conceda as permissões em “Primeiros passos”"],
    ["Al abrir NotchSpot por primera vez arranca", "Opening NotchSpot for the first time launches", "À la première ouverture, NotchSpot lance", "Ao abrir o NotchSpot pela primeira vez, inicia-se"],
    ["Primeros pasos", "First steps", "Premiers pas", "Primeiros passos"],
    [", un asistente que te acompaña por cada permiso y te ayuda a colocar la isla. Puedes volver a abrirlo siempre que quieras en", ", a setup wizard that walks you through each permission and helps position the island. You can reopen it anytime under", ", un assistant qui vous guide à chaque autorisation et vous aide à placer l’îlot. Vous pouvez le relancer dans", ", um assistente que guia você em cada permissão e ajuda a posicionar a ilha. Você pode reabri-lo quando quiser em"],
    ["Ayuda → Repetir el tutorial", "Help → Replay tutorial", "Aide → Revoir le tutoriel", "Ajuda → Repetir tutorial"],
    ["4.1 Accesibilidad (obligatorio)", "4.1 Accessibility (required)", "4.1 Accessibilité (obligatoire)", "4.1 Acessibilidade (obrigatório)"],
    ["Permite mostrar la isla por encima de la barra de estado y ocultarla automáticamente en juegos, vídeos a pantalla completa o las apps que elijas. No lee el contenido de tus apps.", "Allows displaying the island over the status bar and hiding it automatically in games, full-screen videos or apps you choose. Never reads app content.", "Permet d’afficher l’îlot au-dessus de la barre d’état et de le masquer dans les jeux, vidéos plein écran ou apps choisies. Ne lit jamais vos apps.", "Permite mostrar a ilha sobre a barra de status e ocultá-la automaticamente em jogos, vídeos em tela cheia ou apps escolhidos. Não lê o conteúdo dos seus apps."],
    ["Dentro del app, toca", "Inside the app, tap", "Dans l’application, touchez", "Dentro do app, toque em"],
    ["para ir directo a los ajustes de Android.", "to jump straight to Android settings.", "pour accéder directement aux paramètres Android.", "para ir direto às configurações do Android."],
    ["Busca", "Find", "Cherchez", "Procure"],
    ["(suele aparecer en", "(usually listed under", "(généralement dans", "(geralmente aparece em"],
    ["Apps descargadas", "Downloaded apps", "Applis téléchargées", "Apps baixados"],
    ["o", "or", "ou", "ou"],
    ["Servicios instalados", "Installed services", "Services installés", "Serviços instalados"],
    [") y actívalo.", ") and turn it on.", ") et activez-le.", ") e ative."],
    ["¿Ves el aviso «Ajuste restringido»?", "Seeing the “Restricted setting” notice?", "Vous voyez l’alerte « Paramètre restreint » ?", "Viu o aviso “Configuração restrita”?"],
    ["Es una protección estándar de Android 13 o superior para apps instaladas desde APK:", "This is a standard Android 13+ safeguard for sideloaded APKs:", "C’est une protection standard d’Android 13+ pour les applis installées par APK :", "É uma proteção padrão do Android 13+ para apps instalados via APK:"],
    ["Abre", "Open", "Ouvrez", "Abra"],
    ["Ajustes → Aplicaciones → NotchSpot", "Settings → Apps → NotchSpot", "Paramètres → Applications → NotchSpot", "Configurações → Aplicativos → NotchSpot"],
    ["Toca el botón", "Tap the", "Touchez le bouton", "Toque no botão"],
    ["en la esquina superior derecha y selecciona", "button in the top-right corner and choose", "en haut à droite et sélectionnez", "no canto superior direito e selecione"],
    ["Permitir ajustes restringidos", "Allow restricted settings", "Autoriser les paramètres restreints", "Permitir configurações restritas"],
    [". Confirma con tu huella o PIN.", ". Confirm with your fingerprint or PIN.", ". Confirmez avec votre empreinte ou code PIN.", ". Confirme com sua digital ou PIN."],
    ["Regresa a Accesibilidad y activa NotchSpot.", "Return to Accessibility and enable NotchSpot.", "Revenez dans Accessibilité et activez NotchSpot.", "Volte em Acessibilidade e ative o NotchSpot."],
    ["Si Android bloquea el interruptor, el propio app detecta el caso y te muestra este paso en pantalla.", "If Android blocks the switch, the app detects it and shows this step on screen.", "Si Android bloque l’interrupteur, l’application détecte le cas et affiche cette étape.", "Se o Android bloquear o interruptor, o próprio app detecta e mostra esse passo na tela."],
    ["4.2 Acceso a notificaciones (obligatorio)", "4.2 Notification access (required)", "4.2 Accès aux notifications (obligatoire)", "4.2 Acesso a notificações (obrigatório)"],
    ["Necesario para que la isla muestre tus mensajes, controles de música, llamadas, temporizadores e indicaciones de navegación.", "Required so the island can display your messages, music controls, calls, timers and navigation directions.", "Indispensable pour afficher messages, musique, appels, minuteurs et guidage dans l’îlot.", "Necessário para a ilha exibir suas mensagens, controles de música, chamadas, temporizadores e navegação."],
    ["En NotchSpot, pulsa", "In NotchSpot, tap", "Dans NotchSpot, touchez", "No NotchSpot, toque em"],
    ["y acepta el diálogo de confirmación.", "and confirm the prompt.", "et validez la fenêtre de confirmation.", "e aceite a caixa de confirmação."],
    ["Si aparece «Ajuste restringido», aplica exactamente el mismo paso que en 4.1.", "If “Restricted setting” appears, follow the exact same step as in 4.1.", "Si « Paramètre restreint » apparaît, suivez exactement l’étape 4.1.", "Se aparecer “Configuração restrita”, siga exatamente o mesmo passo de 4.1."],
    ["4.3 Batería sin restricciones (recomendado)", "4.3 Unrestricted battery (recommended)", "4.3 Batterie sans restriction (recommandé)", "4.3 Bateria sem restrições (recomendado)"],
    ["Batería", "Battery", "Batterie", "Bateria"],
    ["en la lista de permisos y selecciona", "in the permissions list and select", "dans la liste des autorisations et choisissez", "na lista de permissões e selecione"],
    ["Sin restricciones", "Unrestricted", "Sans restriction", "Sem restrições"],
    ["Permitir", "Allow", "Autoriser", "Permitir"],
    [") para que Android no detenga la isla cuando bloqueas la pantalla.", ") so Android does not stop the island when you lock your screen.", ") pour qu’Android n’arrête pas l’îlot lorsque l’écran est verrouillé.", ") para que o Android não pare a ilha ao bloquear a tela."],
    ["4.4 Permisos opcionales", "4.4 Optional permissions", "4.4 Autorisations optionnelles", "4.4 Permissões opcionais"],
    ["NotchSpot solo los pide si activas la función correspondiente:", "NotchSpot only asks for them if you enable the matching feature:", "NotchSpot ne les demande que si vous activez la fonction associée :", "O NotchSpot só pede se você ativar o recurso correspondente:"],
    ["Qué desbloquea", "What it unlocks", "Ce qu’elle débloque", "O que desbloqueia"],
    ["Visualizador «al ritmo del audio» (solo lee el pulso; nunca graba)", "Audio-reactive visualizer (reads the beat only; never records)", "Visualiseur au rythme du son (lit le rythme ; n’enregistre jamais)", "Visualizador “no ritmo do áudio” (só lê o pulso; nunca grava)"],
    ["Tarjeta con tu próximo evento", "Card with your next calendar event", "Carte de votre prochain événement", "Cartão com seu próximo evento"],
    ["Aviso de auriculares conectados y su batería", "Connected earbuds alert & battery level", "Alerte écouteurs connectés et batterie", "Aviso de fones conectados e bateria"],
    ["Control de brillo desde el panel rápido", "Brightness control from the quick panel", "Réglage de luminosité depuis le panneau rapide", "Controle de brilho pelo painel rápido"],
    ["Notificación fija de Protección máxima", "Persistent Max protection notification", "Notification permanente Protection maximale", "Notificação fixa de Proteção máxima"],
    ["Modo alternativo sin Accesibilidad", "Fallback mode without Accessibility", "Mode alternatif sans Accessibilité", "Modo alternativo sem Acessibilidade"],
    ["5. Ajuste recomendado para Xiaomi, Redmi y POCO (HyperOS)", "5. Recommended setup for Xiaomi, Redmi & POCO (HyperOS)", "5. Réglages recommandés pour Xiaomi, Redmi et POCO (HyperOS)", "5. Ajuste recomendado para Xiaomi, Redmi e POCO (HyperOS)"],
    ["HyperOS suele cerrar procesos en segundo plano de forma muy estricta. Para que tu isla no desaparezca nunca, entra en", "HyperOS kills background processes very strictly. To make sure your island never disappears, open", "HyperOS ferme très strictement les tâches en arrière-plan. Pour que l’îlot reste actif, ouvrez", "O HyperOS encerra processos em segundo plano de forma bem rígida. Para que sua ilha nunca suma, abra"],
    ["Permisos y guía Xiaomi", "Permissions & Xiaomi guide", "Autorisations et guide Xiaomi", "Permissões e guia Xiaomi"],
    ["dentro del app y completa estos 5 puntos:", "inside the app and complete these 5 items:", "dans l’application et suivez ces 5 points :", "dentro do app e conclua estes 5 pontos:"],
    ["Batería → Sin restricciones.", "Battery → Unrestricted.", "Batterie → Sans restriction.", "Bateria → Sem restrições."],
    ["Inicio automático → activado.", "Autostart → enabled.", "Démarrage automatique → activé.", "Início automático → ativado."],
    ["Candado en Recientes:", "Lock in Recents:", "Cadenas dans Récents :", "Cadeado em Recentes:"],
    ["abre tus apps recientes, mantén pulsada la tarjeta de NotchSpot y toca el icono del", "open recent apps, press and hold the NotchSpot card and tap the", "ouvrez les applis récentes, maintenez la carte NotchSpot et touchez l’icône de", "abra os apps recentes, segure o cartão do NotchSpot e toque no ícone de"],
    ["candado", "lock", "cadenas", "cadeado"],
    ["Liberar memoria al bloquear → Nunca", "Clear cache when locked → Never", "Vider la mémoire au verrouillage → Jamais", "Limpar memória ao bloquear → Nunca"],
    ["(si aparece en tu versión de HyperOS).", "(if present on your HyperOS build).", "(si cette option existe dans votre version d’HyperOS).", "(se aparecer na sua versão do HyperOS)."],
    ["dentro de NotchSpot para mantener una notificación fija que protege el servicio.", "inside NotchSpot to keep a persistent notification protecting the service.", "dans NotchSpot afin de maintenir une notification protégeant le service.", "dentro do NotchSpot para manter uma notificação fixa que protege o serviço."],
    ["Si algún día se detiene igual, abre", "If it still stops someday, open", "Si elle s’arrête malgré tout, ouvrez", "Se um dia ainda parar, abra"],
    ["Permisos y guía Xiaomi → Historial de permisos y cierres", "Permissions & Xiaomi guide → Permission & kill history", "Autorisations et guide Xiaomi → Historique des fermetures", "Permissões e guia Xiaomi → Histórico de permissões e encerramentos"],
    [": te mostrará qué parte del sistema la cerró y qué opción revisar.", ": it will show which system component stopped it and which setting to check.", " : il indique quel composant système l’a fermée et quel réglage vérifier.", ": mostrará qual parte do sistema a encerrou e qual opção revisar."],
    ["Desde", "From", "Depuis", "Em"],
    ["Inicio", "Home", "Accueil", "Início"],
    [", toca", ", tap", ", touchez", ", toque em"],
    ["Probar la isla", "Test the island", "Tester l’îlot", "Testar a ilha"],
    ["para simular música, mensajes, temporizadores y llamadas y comprobar al momento cómo se comportan en tu pantalla.", "to simulate music, messages, timers and calls and see right away how they behave on your screen.", "pour simuler musique, messages, minuteurs et appels directement sur votre écran.", "para simular música, mensagens, temporizadores e chamadas e ver na hora como ficam na sua tela."],
    ["Si quieres ajustar el encaje alrededor del lente, abre", "If you want to fine-tune the fit around the lens, open", "Pour ajuster le placement autour de l’objectif, ouvrez", "Se quiser refinar o encaixe ao redor da lente, abra"],
    ["Píldora en reposo → Calibrar la píldora", "Idle pill → Calibrate pill", "Pilule au repos → Calibrer la pilule", "Pílula em repouso → Calibrar pílula"],
    ["y afina el tamaño y la posición mirando directamente a tu cámara.", "and dial in size and position while looking straight at your camera.", "et réglez taille et position face à votre caméra.", "e ajuste o tamanho e a posição olhando direto para a câmera."],
    ["7. Actualizar, volver atrás o desinstalar", "7. Update, downgrade or uninstall", "7. Mettre à jour, rétrograder ou désinstaller", "7. Atualizar, voltar versão ou desinstalar"],
    ["Actualizar:", "Updating:", "Mettre à jour :", "Atualizar:"],
    ["descarga el APK nuevo desde esta página e instálalo encima. Tus ajustes y perfiles se conservan intactos. Como NotchSpot no tiene acceso a Internet, no busca actualizaciones por sí sola.", "download the new APK from this page and install it over the old one. Your settings and profiles remain intact. Without Internet access, NotchSpot never checks for updates automatically.", "téléchargez le nouvel APK ici et installez-le par-dessus. Vos réglages et profils restent intacts. Sans accès à Internet, NotchSpot ne recherche pas de mises à jour seule.", "baixe o novo APK desta página e instale por cima. Seus ajustes e perfis ficam intactos. Sem acesso à Internet, o NotchSpot não procura atualizações sozinho."],
    ["Volver a una versión anterior:", "Downgrading:", "Revenir à une ancienne version :", "Voltar para uma versão anterior:"],
    ["Android impide instalar una versión más vieja encima de una más reciente. Hazlo en este orden para no perder tu configuración:", "Android blocks installing an older version over a newer one. Follow this order so you do not lose your setup:", "Android empêche d’installer une version antérieure par-dessus une plus récente. Procédez dans cet ordre :", "O Android impede instalar uma versão mais antiga sobre uma mais recente. Siga esta ordem para não perder seus ajustes:"],
    ["Copia de seguridad → Guardar copia ahora", "Backup → Save backup now", "Sauvegarde → Enregistrer maintenant", "Backup → Salvar backup agora"],
    ["Desinstala NotchSpot.", "Uninstall NotchSpot.", "Désinstallez NotchSpot.", "Desinstale o NotchSpot."],
    ["Instala el APK de la versión anterior.", "Install the older version’s APK.", "Installez l’APK de la version précédente.", "Instale o APK da versão anterior."],
    ["Copia de seguridad → Restaurar desde un archivo", "Backup → Restore from file", "Sauvegarde → Restaurer depuis un fichier", "Backup → Restaurar de um arquivo"],
    ["y elige tu copia.", "and select your backup.", "et choisissez votre sauvegarde.", "e escolha o seu backup."],
    ["Desinstalar de forma limpia:", "Clean uninstall:", "Désinstallation propre :", "Desinstalar de forma limpa:"],
    ["entra en", "open", "allez dans", "acesse"],
    [". Primero devuelve las notificaciones flotantes de Android a su estado original y luego abre el desinstalador. Si la desinstalas directamente desde los ajustes del sistema, quizá debas reactivar a mano las notificaciones flotantes de algunas apps.", ". It first restores Android’s heads-up notifications to their default state and then opens the uninstaller. If you uninstall straight from system settings, you may need to re-enable heads-up notifications for some apps manually.", ". Cela rétablit d’abord les notifications flottantes d’Android avant d’ouvrir le désinstalleur. En passant par les paramètres système, vous devrez peut-être les réactiver manuellement.", ". Primeiro restaura as notificações flutuantes do Android ao estado original e depois abre o desinstalador. Se desinstalar direto pelas configurações do sistema, talvez precise reativar manualmente alguns apps."],
    ["«App no instalada» o «No se instaló la aplicación»", "“App not installed”", "« Application non installée »", "“App não instalado”"],
    ["Qué suele ocurrir", "Common cause", "Cause fréquente", "O que costuma ocorrer"],
    ["Cómo resolverlo", "How to fix it", "Comment résoudre", "Como resolver"],
    ["Tienes instalada una copia con otra firma", "A copy with a different signature is already installed", "Une copie avec une autre signature est déjà installée", "Você tem instalada uma cópia com outra assinatura"],
    ["Guarda una copia de seguridad, desinstala la anterior e instala el APK de esta página", "Save a backup, uninstall the previous copy and install the APK from this page", "Sauvegardez vos réglages, désinstallez l’ancienne copie et installez l’APK d’ici", "Salve um backup, desinstale a versão anterior e instale o APK desta página"],
    ["Intentas instalar una versión anterior sobre una nueva", "You are trying to install an older version over a newer one", "Vous tentez d’installer une ancienne version sur une plus récente", "Você está tentando instalar uma versão antiga sobre uma nova"],
    ["Sigue los 4 pasos de «Volver a una versión anterior»", "Follow the 4 steps under “Downgrading”", "Suivez les 4 étapes de « Revenir à une ancienne version »", "Siga os 4 passos de “Voltar para uma versão anterior”"],
    ["El archivo se descargó incompleto", "The file download was incomplete", "Le téléchargement du fichier est incomplet", "O arquivo foi baixado incompleto"],
    ["Vuelve a descargarlo y comprueba su huella SHA-256", "Download it again and verify its SHA-256 hash", "Téléchargez-le à nouveau et vérifiez son empreinte SHA-256", "Baixe novamente e confira o hash SHA-256"],
    ["Falta espacio de almacenamiento", "Not enough storage space", "Espace de stockage insuffisant", "Falta espaço de armazenamento"],
    ["Libera al menos 50 MB y repite la instalación", "Free up at least 50 MB and try installing again", "Libérez au moins 50 Mo et relancez l’installation", "Libere pelo menos 50 MB e tente instalar novamente"],
    ["Lo abriste con un instalador de terceros", "You opened it with a third-party installer", "Vous l’avez ouvert avec un installeur tiers", "Você abriu com um instalador de terceiros"],
    ["Ábrelo directamente desde", "Open it directly from", "Ouvrez-le directement depuis", "Abra diretamente em"],
    ["«Error al analizar el paquete»", "“There was a problem parsing the package”", "« Erreur d’analyse du paquet »", "“Erro ao analisar o pacote”"],
    ["Casi siempre significa que descargaste la edición que no corresponde a tu Android. Si tu teléfono usa Android 8, 9 o 10, baja la", "Almost always means you downloaded the wrong edition for your Android version. If your phone runs Android 8, 9 or 10, download the", "Signifie presque toujours que l’édition ne correspond pas à votre Android. Pour Android 8, 9 ou 10, téléchargez l’", "Quase sempre significa que você baixou a edição errada para o seu Android. Se o celular usa Android 8, 9 ou 10, baixe a"],
    ["No veo la isla en pantalla", "I cannot see the island on screen", "Je ne vois pas l’îlot à l’écran", "Não vejo a ilha na tela"],
    ["Abre NotchSpot: la tarjeta superior de", "Open NotchSpot: the top card on", "Ouvrez NotchSpot : la carte en haut de", "Abra o NotchSpot: o cartão superior em"],
    ["te dirá exactamente qué permiso falta o por qué está oculta temporalmente (un juego, pantalla completa o modo horizontal).", "will tell you exactly which permission is missing or why it is temporarily hidden (a game, full-screen video or landscape mode).", "vous dira exactement quelle autorisation manque ou pourquoi il est masqué (jeu, plein écran ou paysage).", "dirá exatamente qual permissão falta ou por que está oculta no momento (jogo, tela cheia ou modo paisagem)."],
    ["Me salen las notificaciones duplicadas", "I see duplicate notifications", "J’ai des notifications en double", "Minhas notificações aparecem duplicadas"],
    ["Notificaciones del sistema", "System notifications", "Notifications système", "Notificações do sistema"],
    ["dentro del app para ocultar las flotantes nativas. En algunos modelos (en especial Android 8), la guía", "inside the app to hide native heads-up popups. On some devices (especially Android 8), the", "dans l’application pour masquer les bannières natives. Sur certains modèles (surtout Android 8), le guide", "dentro do app para ocultar as flutuantes nativas. Em alguns modelos (especialmente Android 8), o guia"],
    ["Manual, app por app", "Manual, app by app", "Manuel, app par app", "Manual, app por app"],
    ["te lleva una a una.", "guide walks you through them one by one.", "vous accompagne une par une.", "guia você uma por uma."],
    ["La isla no queda centrada sobre el lente", "The island is not centered over the camera", "L’îlot n’est pas centré sur l’objectif", "A ilha não fica centralizada na lente"],
    ["Usa", "Use", "Utilisez", "Use"],
    ["Calibrar la píldora", "Calibrate pill", "Calibrer la pilule", "Calibrar pílula"],
    [". Si tu pantalla tiene muesca, elige notch en U o en V dentro de", ". If your screen has a notch, pick U-notch or V-notch under", ". Si votre écran a une encoche, choisissez U ou V dans", ". Se a tela tiver entalhe, escolha notch em U ou V em"],
    ["Píldora en reposo → Corte de pantalla", "Idle pill → Display cutout", "Pilule au repos → Découpe d’écran", "Pílula em repouso → Recorte de tela"],
    ["HyperOS la cierra sola en Xiaomi", "HyperOS keeps closing it on Xiaomi", "HyperOS la ferme sur Xiaomi", "O HyperOS fecha sozinho no Xiaomi"],
    ["Comprueba los 5 puntos de la sección 5 y asegúrate de tener activa", "Double-check the 5 items in section 5 and make sure you enabled", "Vérifiez les 5 points de la section 5 et assurez-vous d’avoir activé", "Confira os 5 pontos da seção 5 e garanta que ativou"],

    /* Página Novedades (/novedades/) */
    ["HISTORIAL DE VERSIONES", "RELEASE HISTORY", "HISTORIQUE DES VERSIONS", "HISTÓRICO DE VERSÕES"],
    ["Cómo evoluciona NotchSpot", "How NotchSpot evolves", "L’évolution de NotchSpot", "Como o NotchSpot evolui"],
    ["La versión más reciente aparece abierta arriba. Cada publicación incluye dos ediciones: normal (Android 11 o superior) y Edición Android 8 (Android 8, 9 y 10).", "The newest release is expanded at the top. Every release includes two editions: standard (Android 11+) and Android 8 Edition (Android 8, 9 and 10).", "La version la plus récente est ouverte en haut. Chaque sortie inclut deux éditions : standard (Android 11+) et Édition Android 8 (Android 8, 9 et 10).", "A versão mais recente aparece aberta no topo. Cada lançamento inclui duas edições: padrão (Android 11+) e Edição Android 8 (Android 8, 9 e 10)."],
    ["Animaciones más suaves con menos trabajo por fotograma, especialmente perceptibles en teléfonos modestos.", "Smoother animations with less work per frame, especially noticeable on modest devices.", "Animations plus fluides avec moins de travail par image, surtout sur les appareils modestes.", "Animações mais suaves com menos trabalho por quadro, especialmente perceptíveis em celulares modestos."],
    ["Las fotos, avatares, iconos y colores de las notificaciones se cargan en segundo plano para abrir cada tarjeta sin tirones.", "Notification photos, avatars, icons and colors load in the background so every card opens without stutter.", "Les photos, avatars, icônes et couleurs des notifications chargent en arrière-plan pour ouvrir chaque carte sans saccade.", "Fotos, avatares, ícones e cores das notificações carregam em segundo plano para abrir cada cartão sem engasgos."],
    ["Las carátulas de música también se procesan en segundo plano.", "Music album covers are also processed in the background.", "Les pochettes de musique sont également traitées en arrière-plan.", "As capas de música também são processadas em segundo plano."],
    ["Alarmas y calendario dejan de consultarse cada 30 segundos: solo se revisan cuando hace falta y reaccionan al instante si modificas un evento.", "Alarms and calendar are no longer polled every 30 seconds—they check only when needed and react immediately to changes.", "Alarmes et calendrier ne sont plus interrogés toutes les 30 secondes : ils réagissent immédiatement à chaque changement.", "Alarmes e calendário deixam de ser consultados a cada 30 segundos: só verificam quando precisa e reagem na hora a qualquer mudança."],
    ["Los ajustes se guardan sin frenar la pantalla —incluso al arrastrar un deslizador— y no se pierden si el app se cierra de golpe.", "Settings save without blocking the UI—even while dragging a slider—and won’t be lost on sudden kills.", "Les réglages s’enregistrent sans bloquer l’écran — même en glissant un curseur — et résistent aux fermetures brutales.", "Os ajustes são salvos sem travar a tela — mesmo arrastando um controle deslizante — e não se perdem se o app fechar de repente."],
    ["Guardado más seguro para el historial local.", "Safer persistence for local notification history.", "Enregistrement plus sûr pour l’historique local.", "Salvamento mais seguro para o histórico local."],
    ["Arranque del app sensiblemente más rápido.", "Noticeably faster app startup.", "Démarrage de l’application nettement plus rapide.", "Inicialização do app visivelmente mais rápida."],
    ["Descargar versión 1.21.0", "Download version 1.21.0", "Télécharger la version 1.21.0", "Baixar versão 1.21.0"],
    ["La isla nace y vuelve por la cámara", "The island emerges from and returns into the camera", "L’îlot naît et revient par la caméra", "A ilha nasce e volta pela câmera"],
    ["Al iniciar, desbloquear o volver de un juego o vídeo a pantalla completa, la isla brota desde la cámara: pasa de círculo a píldora y hace el camino inverso al ocultarse. Puedes desactivarlo en", "On launch, unlock or return from a game or full-screen video, the island springs from the camera—circle to pill—and reverses when hiding. You can toggle it under", "Au démarrage, au déverrouillage ou au retour d’un jeu/vidéo plein écran, l’îlot jaillit de la caméra (cercle → pilule) et fait l’inverse en se masquant. Désactivable dans", "Ao iniciar, desbloquear ou voltar de um jogo ou vídeo em tela cheia, a ilha brota da câmera: passa de círculo a pílula e faz o caminho inverso ao se ocultar. Você pode desativar em"],
    ["Apariencia → Animación", "Appearance → Animation", "Apparence → Animation", "Aparência → Animação"],
    ["Cuando termina una actividad y permanece la píldora en reposo, se encoge de lado suavemente hasta ella.", "When an activity ends and the idle pill stays visible, it shrinks smoothly sideways back into place.", "Lorsqu’une activité se termine et que la pilule au repos reste active, elle se rétracte latéralement en douceur.", "Quando uma atividade termina e a pílula em repouso permanece, ela encolhe lateralmente de forma suave."],
    ["Indicador de cámara frontal:", "Front camera indicator:", "Indicateur de caméra frontale :", "Indicador de câmera frontal:"],
    ["al encenderse el lente frontal, lanza una onda, dibuja un anillo fino alrededor y muestra qué app la está usando.", "when the front lens turns on, it sends out a ripple, draws a fine ring around it and shows which app is using it.", "à l’activation de l’objectif frontal, émet une onde, trace un fin anneau et indique quelle app l’utilise.", "ao ligar a lente frontal, dispara uma onda, desenha um anel fino ao redor e mostra qual app está usando."],
    ["El anillo rodea siempre por fuera la zona de protección de Android: se calcula sola o puedes afinarla con la cámara abierta desde un panel flotante.", "The ring always wraps outside Android’s camera safe zone: auto-calculated or fine-tuned live with a floating panel.", "L’anneau contourne toujours la zone de protection d’Android : calculé automatiquement ou réglable en direct.", "O anel contorna sempre por fora a zona de proteção do Android: é calculado sozinho ou ajustado ao vivo em um painel flutuante."],
    ["Calibración del anillo:", "Ring calibration:", "Calibrage de l’anneau :", "Calibração do anel:"],
    ["ajuste fino de tamaño, grosor y posición de medio en medio punto, con 24 colores y tono libre.", "half-point fine tuning of size, thickness and position, with 24 presets and a custom color picker.", "réglage fin de taille, épaisseur et position par demi-point, avec 24 couleurs et teinte libre.", "ajuste fino de tamanho, espessura e posição de meio em meio ponto, com 24 cores e tom livre."],
    ["El aviso de qué app usa la cámara estrena su propia píldora con tamaño y posición independientes.", "The camera-in-use alert gets its own pill with independent size and position.", "L’alerte d’app utilisant la caméra dispose de sa propre pilule réglable séparément.", "O aviso de qual app usa a câmera ganha sua própria pílula com tamanho e posição independentes."],
    ["Mocha × Drácula y tramas pop-art", "Mocha × Dracula & pop-art halftones", "Mocha × Dracula et trames pop-art", "Mocha × Drácula e tramas pop-art"],
    ["Nuevo tema principal", "New signature theme", "Nouveau thème principal", "Novo tema principal"],
    ["Mocha × Drácula", "Mocha × Dracula", "Mocha × Dracula", "Mocha × Drácula"],
    ["junto con su versión clara.", "alongside its light counterpart.", "accompagné de sa version claire.", "junto com sua versão clara."],
    ["Tramas pop-art de puntos y rayas en mosaicos, tarjetas y fondos.", "Pop-art dot and stripe halftones on tiles, cards and backgrounds.", "Trames pop-art à points et rayures sur tuiles, cartes et fonds.", "Tramas pop-art de pontos e listras em mosaicos, cartões e fundos."],
    ["Modos de energía", "Power modes", "Modes d’énergie", "Modos de energia"],
    ["y límite de fotogramas para reducir aún más el trabajo en segundo plano.", "and frame-rate cap to further cut background work.", "et limite d’images par seconde pour réduire encore la charge en arrière-plan.", "e limite de quadros para reduzir ainda mais o trabalho em segundo plano."],
    ["Guías de permisos plegables que se adaptan solo a lo que falta por activar.", "Collapsible permission guides showing only what is left to enable.", "Guides d’autorisations repliables affichant uniquement ce qu’il reste à activer.", "Guias de permissões recolhíveis que mostram só o que falta ativar."],
    ["Copias de seguridad más rápidas con barra de progreso.", "Faster backups with a progress bar.", "Sauvegardes plus rapides avec barre de progression.", "Backups mais rápidos com barra de progresso."],
    ["y guía dedicada para evitar cierres en HyperOS.", "and dedicated guide to prevent background kills on HyperOS.", "et guide dédié pour éviter les fermetures sous HyperOS.", "e guia dedicado para evitar encerramentos no HyperOS."],
    ["Detección automática si HyperOS congela el app con la pantalla encendida: lo registra en el historial, redibuja la isla y sugiere activar Protección máxima.", "Automatically detects if HyperOS freezes the app while the screen is on, logs it, redraws the island and suggests Max protection.", "Détection automatique si HyperOS gèle l’app écran allumé : journalisation, redessin de l’îlot et suggestion de Protection maximale.", "Detecção automática se o HyperOS congelar o app com a tela ligada: registra no histórico, redesenha a ilha e sugere ativar a Proteção máxima."],
    ["El historial identifica qué componente detuvo el app (Seguridad de HyperOS, Recientes o Ajustes).", "History identifies which component stopped the app (HyperOS Security, Recents or Settings).", "L’historique identifie le composant ayant arrêté l’app (Sécurité HyperOS, Récents ou Paramètres).", "O histórico identifica qual componente parou o app (Segurança do HyperOS, Recentes ou Configurações)."],
    ["Corregido el fallo que dejaba translúcida la píldora tras deslizar una notificación.", "Fixed a bug that left the pill translucent after swiping a notification away.", "Correction du bug laissant la pilule translucide après avoir glissé une notification.", "Corrigido o erro que deixava a pílula translúcida após deslizar uma notificação."],
    ["Notch en U y V y Edición Android 8", "U/V notch support & Android 8 Edition", "Encoche en U/V et Édition Android 8", "Notch em U/V e Edição Android 8"],
    ["Modo específico para pantallas con muesca en U o en V.", "Dedicated mode for screens with a U- or V-shaped notch.", "Mode dédié aux écrans avec encoche en U ou en V.", "Modo específico para telas com notch em U ou V."],
    ["Estreno de la", "Launch of", "Lancement de l’", "Estreia da"],
    [", pensada para teléfonos con Android 8, 9 y 10.", ", built for phones running Android 8, 9 and 10.", ", conçue pour Android 8, 9 et 10.", ", pensada para celulares com Android 8, 9 e 10."],
    ["Optimización de rendimiento", "Performance optimization", "Optimisation des performances", "Otimização de desempenho"],
    ["Revisión a fondo del consumo interno para reducir carga de procesador y gasto de batería.", "Deep review of internal overhead to lower CPU load and battery draw.", "Refonte de la consommation interne pour réduire la charge CPU et l’usage batterie.", "Revisão profunda do consumo interno para reduzir o uso de processador e bateria."],
    ["Más estabilidad en el día a día", "Everyday stability improvements", "Stabilité renforcée au quotidien", "Mais estabilidade no dia a dia"],
    ["Corregidos cierres y reinicios inesperados.", "Fixed unexpected crashes and restarts.", "Correction de fermetures et redémarrages imprévus.", "Corrigidos fechamentos e reinicializações inesperadas."],
    ["La isla ya no vuelve transparente tras reiniciar el teléfono.", "The island no longer turns transparent after rebooting your phone.", "L’îlot ne devient plus transparent après un redémarrage.", "A ilha não volta mais a ficar transparente após reiniciar o celular."],
    ["La píldora en reposo mantiene siempre el tamaño elegido.", "The idle pill always keeps your chosen size.", "La pilule au repos conserve toujours la taille choisie.", "A pílula em repouso mantém sempre o tamanho escolhido."],
    ["Nueva guía rápida para cuando Xiaomi revoca el permiso de Accesibilidad.", "New quick guide for when Xiaomi revokes Accessibility permission.", "Nouveau guide rapide lorsque Xiaomi révoque l’Accessibilité.", "Novo guia rápido para quando a Xiaomi revoga a permissão de Acessibilidade."],
    ["Actividades en vivo y panel rápido", "Live activities & quick panel", "Activités en direct et panneau rapide", "Atividades ao vivo e painel rápido"],
    ["Códigos de verificación", "Verification codes", "Codes de vérification", "Códigos de verificação"],
    ["copiables en un toque, imágenes en notificaciones, respuestas sugeridas y color propio por app.", "copied in one tap, notification images, suggested replies and per-app accent colors.", "copiables en un geste, images dans les notifications, réponses suggérées et couleur par app.", "copiáveis em um toque, imagens nas notificações, respostas sugeridas e cor própria por app."],
    ["Nuevas actividades en vivo: alarmas, próximo evento del calendario, música y carga.", "New live activities: alarms, next calendar event, music and charging.", "Nouvelles activités en direct : alarmes, prochain événement, musique et charge.", "Novas atividades ao vivo: alarmes, próximo evento do calendário, música e carregamento."],
    ["configurable al mantener pulsada la píldora en reposo.", "customizable via long-press on the idle pill.", "personnalisable par appui long sur la pilule au repos.", "configurável ao segurar a pílula em repouso."],
    ["Estilos de animación y opción integrada para reducir el movimiento.", "Animation styles and built-in reduced motion option.", "Styles d’animation et option intégrée de réduction des mouvements.", "Estilos de animação e opção integrada para reduzir o movimento."],
    ["Asistente de calibración, registro de errores, pantalla de batería, novedades y tutorial inicial.", "Calibration wizard, crash log, battery screen, changelog and initial tutorial.", "Assistant de calibrage, journal d’erreurs, écran batterie, nouveautés et tutoriel initial.", "Assistente de calibração, registro de erros, tela de bateria, novidades e tutorial inicial."],
    ["Soporte para italiano y alemán.", "Added Italian and German support.", "Prise en charge de l’italien et de l’allemand.", "Suporte para italiano e alemão."],
    ["Copias de seguridad y nuevos idiomas", "Backups & new languages", "Sauvegardes et nouvelles langues", "Backups e novos idiomas"],
    ["Exportación y restauración de todos los ajustes en archivos locales.", "Export and restore all settings via local files.", "Exportation et restauration de tous les réglages en fichiers locaux.", "Exportação e restauração de todos os ajustes em arquivos locais."],
    ["Transición de cierre de tarjeta a píldora y a círculo.", "Closing transition from card to pill to circle.", "Transition de fermeture carte → pilule → cercle.", "Transição de fechamento de cartão para pílula e círculo."],
    ["Soporte para inglés, portugués y francés.", "Added English, Portuguese and French support.", "Prise en charge de l’anglais, du portugais et du français.", "Suporte para inglês, português e francês."],

    /* Página Privacidad (/privacidad/) */
    ["PRIVACIDAD SIN LETRA PEQUEÑA", "PLAIN-LANGUAGE PRIVACY", "CONFIDENTIALITÉ SANS PETITS CARACTÈRES", "PRIVACIDADE SEM LETRAS MIÚDAS"],
    ["Política de privacidad de NotchSpot", "NotchSpot Privacy Policy", "Politique de confidentialité de NotchSpot", "Política de privacidade do NotchSpot"],
    ["Última actualización: 21 de diciembre de 2026 · Versión documentada:", "Last updated: December 21, 2026 · Documented version:", "Dernière mise à jour : 21 décembre 2026 · Version documentée :", "Última atualização: 21 de dezembro de 2026 · Versão documentada:"],
    ["Aplica tanto al app NotchSpot para Android como a este sitio web. Está escrita en lenguaje claro para que se entienda de un vistazo.", "Applies to both the NotchSpot Android app and this website. Written in plain language so you can understand it at a glance.", "S’applique à l’application Android NotchSpot ainsi qu’à ce site web, rédigée clairement pour être comprise d’un coup d’œil.", "Aplica-se tanto ao app NotchSpot para Android quanto a este site. Escrita em linguagem clara para entender de imediato."],
    ["Lo esencial en tres puntos", "The essentials in three points", "L’essentiel en trois points", "O essencial em três pontos"],
    ["Sin permiso de Internet:", "No Internet permission:", "Sans autorisation Internet :", "Sem permissão de Internet:"],
    ["Android impide que NotchSpot se conecte a ningún servidor. No puede enviar nada fuera de tu teléfono.", "Android prevents NotchSpot from connecting to any server. Nothing can leave your phone.", "Android empêche NotchSpot de joindre le moindre serveur. Rien ne peut quitter votre téléphone.", "O Android impede que o NotchSpot se conecte a qualquer servidor. Nada pode sair do seu celular."],
    ["Cero recolección de datos:", "Zero data collection:", "Zéro collecte de données :", "Zero coleta de dados:"],
    ["no hay cuentas, anuncios, analíticas, informes de fallo automáticos ni rastreadores.", "no accounts, ads, analytics, automatic crash reports or trackers.", "pas de compte, de publicité, d’analytique, de rapport de plantage automatique ni de traceur.", "não há contas, anúncios, analíticas, relatórios automáticos de erro nem rastreadores."],
    ["Control total en tu dispositivo:", "Full control on your device:", "Contrôle total sur votre appareil :", "Controle total no seu aparelho:"],
    ["tus ajustes, tu historial (si lo activas) y tus copias de seguridad se quedan únicamente donde tú decides.", "your settings, history (if enabled) and backups stay only where you choose.", "vos réglages, votre historique (si activé) et vos sauvegardes restent uniquement où vous le décidez.", "seus ajustes, histórico (se ativado) e backups permanecem apenas onde você decidir."],
    ["1. Qué datos trata el app y dónde se quedan", "1. What data the app handles and where it stays", "1. Quelles données l’app traite et où elles restent", "1. Quais dados o app trata e onde ficam"],
    ["Dato", "Data", "Donnée", "Dado"],
    ["Para qué se utiliza", "Purpose", "Usage", "Para que é usado"],
    ["Dónde permanece", "Where it stays", "Où elle reste", "Onde permanece"],
    ["Notificaciones (app, título, texto, imágenes y botones)", "Notifications (app, title, text, images & actions)", "Notifications (app, titre, texte, images et boutons)", "Notificações (app, título, texto, imagens e botões)"],
    ["Mostrarlas en la isla mientras están activas", "Show them in the island while active", "Les afficher dans l’îlot tant qu’elles sont actives", "Exibi-las na ilha enquanto estiverem ativas"],
    ["Solo en memoria; no se guardan salvo que actives el historial", "In memory only; not stored unless you enable history", "En mémoire uniquement ; non conservées sauf si l’historique est activé", "Apenas na memória; não são salvas a menos que você ative o histórico"],
    ["Música en reproducción (canción, artista, carátula y progreso)", "Now playing music (track, artist, cover & progress)", "Musique en cours (titre, artiste, pochette et progression)", "Música em reprodução (faixa, artista, capa e progresso)"],
    ["Píldora y tarjeta de música", "Music pill & card", "Pilule et carte de musique", "Pílula e cartão de música"],
    ["Solo en memoria del teléfono", "In device memory only", "En mémoire du téléphone uniquement", "Apenas na memória do celular"],
    ["Llamadas (nombre o número de la notificación y duración)", "Calls (caller name/number from notification & duration)", "Appels (nom ou numéro de la notification et durée)", "Chamadas (nome ou número da notificação e duração)"],
    ["Píldora y tarjeta de llamada", "Call pill & card", "Pilule et carte d’appel", "Pílula e cartão de chamada"],
    ["App activa en pantalla y modo pantalla completa", "Foreground app & full-screen state", "App active à l’écran et mode plein écran", "App ativo na tela e modo tela cheia"],
    ["Ocultar la isla en juegos, vídeos y apps que elijas", "Hide the island in games, videos and chosen apps", "Masquer l’îlot dans les jeux, vidéos et apps choisies", "Ocultar a ilha em jogos, vídeos e apps escolhidos"],
    ["No se almacena", "Not stored", "Non stocké", "Não é armazenado"],
    ["Uso de cámara frontal y micrófono por otras apps", "Front camera & mic use by other apps", "Usage de la caméra frontale et du micro par d’autres apps", "Uso da câmera frontal e microfone por outros apps"],
    ["Indicadores visuales de cámara y micrófono", "Visual camera & microphone indicators", "Indicateurs visuels de caméra et micro", "Indicadores visuais de câmera e microfone"],
    ["No se guarda; el registro de Diagnóstico es local y se borra al desinstalar", "Not saved; Diagnostic log is local and removed on uninstall", "Non conservé ; le journal de diagnostic est local et supprimé à la désinstallation", "Não é salvo; o registro de Diagnóstico é local e apagado ao desinstalar"],
    ["Próximo evento del calendario (si das permiso)", "Next calendar event (if permitted)", "Prochain événement du calendrier (si autorisé)", "Próximo evento do calendário (se autorizado)"],
    ["Tarjeta de próximo evento", "Upcoming event card", "Carte du prochain événement", "Cartão de próximo evento"],
    ["Ritmo del audio (si activas el visualizador al ritmo)", "Audio beat (if audio-reactive visualizer is enabled)", "Rythme audio (si le visualiseur réactif est activé)", "Ritmo do áudio (se ativar o visualizador reativo)"],
    ["Animar las barras del visualizador", "Animate the visualizer bars", "Animer les barres du visualiseur", "Animar as barras do visualizador"],
    ["Se procesa al vuelo; nunca se graba ni se guarda", "Processed on the fly; never recorded or saved", "Traité à la volée ; jamais enregistré ni conservé", "Processado em tempo real; nunca é gravado nem salvo"],
    ["Batería, carga, auriculares, modo silencio y punto de acceso", "Battery, charging, earbuds, silent mode & hotspot", "Batterie, charge, écouteurs, mode silencieux et partage", "Bateria, carregamento, fones, modo silencioso e roteador"],
    ["Avisos de estado del sistema en la isla", "System status alerts in the island", "Alertes d’état système dans l’îlot", "Avisos de status do sistema na ilha"],
    ["Ajustes y perfiles", "Settings & profiles", "Réglages et profils", "Ajustes e perfis"],
    ["Recordar cómo personalizaste tu isla", "Remember how you customized your island", "Mémoriser la personnalisation de votre îlot", "Lembrar como você personalizou sua ilha"],
    ["Almacenamiento privado del app en tu teléfono", "Private app storage on your phone", "Stockage privé de l’app sur votre téléphone", "Armazenamento privado do app no seu celular"],
    ["Historial de notificaciones (opcional)", "Notification history (optional)", "Historique des notifications (optionnel)", "Histórico de notificações (opcional)"],
    ["Revisar avisos anteriores", "Review past alerts", "Consulter les alertes précédentes", "Revisar avisos anteriores"],
    ["Almacenamiento privado del app; puedes vaciarlo cuando quieras", "Private app storage; clear it anytime", "Stockage privé de l’app ; effaçable à tout moment", "Armazenamento privado do app; você pode limpar quando quiser"],
    ["Registro de errores y cierres", "Error & kill log", "Journal d’erreurs et de fermetures", "Registro de erros e encerramentos"],
    ["Ayudarte a diagnosticar cierres del sistema", "Help you diagnose system kills", "Vous aider à diagnostiquer les fermetures système", "Ajudar você a diagnosticar encerramentos do sistema"],
    ["Local en el teléfono; solo sale si tú decides copiarlo y compartirlo", "Local on your phone; only leaves if you copy and share it", "Local sur le téléphone ; ne sort que si vous le copiez", "Local no celular; só sai se você decidir copiar e compartilhar"],
    ["Copias de seguridad", "Backups", "Sauvegardes", "Backups"],
    ["Exportar y restaurar tu configuración", "Export & restore your configuration", "Exporter et restaurer votre configuration", "Exportar e restaurar sua configuração"],
    ["Archivos", "Files", "Fichiers", "Arquivos"],
    ["en la carpeta que elijas (por defecto, Descargas/NotchSpot)", "in the folder you pick (default: Downloads/NotchSpot)", "dans le dossier de votre choix (par défaut : Téléchargements/NotchSpot)", "na pasta que você escolher (padrão: Downloads/NotchSpot)"],
    ["2. Lo que NotchSpot nunca hace", "2. What NotchSpot never does", "2. Ce que NotchSpot ne fait jamais", "2. O que o NotchSpot nunca faz"],
    ["No se conecta a Internet: directamente carece del permiso para hacerlo.", "Never connects to the Internet: it does not even hold the permission.", "Ne se connecte pas à Internet : elle ne dispose pas de cette autorisation.", "Não se conecta à Internet: nem sequer possui permissão para isso."],
    ["No vende, cede ni comparte información personal porque no recopila ninguna.", "Never sells, transfers or shares personal data because it collects none.", "Ne vend, ne cède ni ne partage aucune donnée personnelle car elle n’en collecte aucune.", "Não vende, cede nem compartilha dados pessoais porque não coleta nenhum."],
    ["No muestra publicidad ni incorpora SDK de analítica o telemetría.", "Shows no ads and includes no analytics or telemetry SDKs.", "N’affiche aucune publicité et n’intègre aucun SDK d’analytique ou de télémétrie.", "Não exibe anúncios nem inclui SDKs de analítica ou telemetria."],
    ["No graba sonido: el permiso opcional de micrófono solo sirve para leer el ritmo de lo que ya se está reproduciendo.", "Never records audio: the optional microphone permission only reads the beat of audio already playing.", "N’enregistre aucun son : l’autorisation micro optionnelle sert uniquement à lire le rythme en cours.", "Não grava som: a permissão opcional de microfone serve apenas para ler o ritmo do que já está tocando."],
    ["No lee el contenido de tus apps mediante Accesibilidad: lo usa únicamente para dibujar la isla y saber qué app está en primer plano.", "Never reads your app content via Accessibility: it only uses it to draw the island and know which app is in the foreground.", "Ne lit pas le contenu de vos apps via l’Accessibilité : elle sert uniquement à dessiner l’îlot et détecter l’app au premier plan.", "Não lê o conteúdo dos seus apps pela Acessibilidade: usa apenas para desenhar a ilha e saber qual app está em primeiro plano."],
    ["3. Permisos de Android", "3. Android permissions", "3. Autorisations Android", "3. Permissões do Android"],
    ["Puedes consultar el desglose completo de permisos en la página principal, dentro de", "You can view the complete permission breakdown on the home page under", "Vous pouvez consulter le détail complet des autorisations sur la page d’accueil, dans", "Você pode consultar o detalhamento completo das permissões na página inicial, em"],
    ["Privacidad → Qué permisos pide y exactamente para qué", "Privacy → Which permissions it requests and exactly why", "Confidentialité → Quelles autorisations sont demandées et pourquoi", "Privacidade → Quais permissões pede e exatamente para quê"],
    [". Los permisos opcionales solo se solicitan cuando activas su función, y puedes revocarlos en cualquier momento desde los ajustes de Android.", ". Optional permissions are requested only when you enable their feature, and you can revoke them anytime in Android settings.", ". Les autorisations optionnelles ne sont demandées qu’à l’activation de leur fonction et sont révocables à tout moment.", ". As permissões opcionais só são pedidas quando você ativa o recurso, e podem ser revogadas a qualquer momento nas configurações do Android."],
    ["4. Privacidad en este sitio web", "4. Privacy on this website", "4. Confidentialité sur ce site web", "4. Privacidade neste site"],
    ["Sin cookies de seguimiento. Solo guarda en tu navegador (", "No tracking cookies. Only stores in your browser (", "Aucun cookie de suivi. Stocke uniquement dans votre navigateur (", "Sem cookies de rastreamento. Armazena apenas no seu navegador ("],
    [") si preferiste el tema claro u oscuro.", ") your preferred theme and language.", ") votre préférence de thème et de langue.", ") sua preferência de tema e idioma."],
    ["Cero recursos de terceros: fuentes, iconos, scripts e imágenes se sirven desde este mismo dominio.", "Zero third-party resources: fonts, icons, scripts and images are served from this same domain.", "Zéro ressource tierce : polices, icônes, scripts et images proviennent de ce même domaine.", "Zero recursos de terceiros: fontes, ícones, scripts e imagens são servidos deste mesmo domínio."],
    ["Sin analíticas ni píxeles externos.", "No external analytics or tracking pixels.", "Aucune analytique ni pixel externe.", "Sem analíticas nem pixels externos."],
    ["5. Menores de edad", "5. Children", "5. Mineurs", "5. Menores de idade"],
    ["NotchSpot no está dirigido a menores de 13 años y no recoge datos de ninguna persona.", "NotchSpot is not directed at children under 13 and collects no personal data from anyone.", "NotchSpot ne s’adresse pas aux moins de 13 ans et ne collecte aucune donnée personnelle.", "O NotchSpot não é direcionado a menores de 13 anos e não coleta dados de nenhuma pessoa."],
    ["6. Tus derechos sobre tus datos", "6. Your data rights", "6. Vos droits sur vos données", "6. Seus direitos sobre seus dados"],
    ["Al no recopilar datos personales, no almacenamos ninguna información tuya que entregar, rectificar o eliminar. Todo lo que genera el app vive en tu teléfono y se elimina desde sus ajustes (historial, copias) o desinstalando el app.", "Because we collect no personal data, we store nothing to export, correct or delete. Everything generated by the app lives on your phone and can be cleared in its settings or by uninstalling.", "Comme aucune donnée personnelle n’est collectée, nous ne stockons rien à fournir, rectifier ou supprimer. Tout reste sur votre appareil et s’efface depuis les réglages ou en désinstallant l’app.", "Como não coletamos dados pessoais, não armazenamos nenhuma informação sua para entregar, corrigir ou excluir. Tudo o que o app gera fica no seu celular e é apagado nos ajustes ou ao desinstalar."],
    ["7. Actualizaciones de esta política", "7. Updates to this policy", "7. Mises à jour de cette politique", "7. Atualizações desta política"],
    ["Si una futura versión cambia algún aspecto descrito aquí, actualizaremos esta página y su fecha antes de publicar la descarga.", "If a future release changes anything described here, we will update this page and its date before publishing the download.", "Si une future version modifie un point décrit ici, nous mettrons à jour cette page et sa date avant la publication.", "Se uma versão futura mudar algo descrito aqui, atualizaremos esta página e sua data antes de publicar o download."],
    ["8. Contacto", "8. Contact", "8. Contact", "8. Contato"],

    /* Alts descriptivos de imágenes */
    ["La isla en reposo: una píldora negra alrededor de la cámara", "Idle island: a black pill around the camera", "Îlot au repos : une pilule noire autour de la caméra", "Ilha em repouso: uma pílula preta ao redor da câmera"],
    ["La isla con una canción sonando: carátula a la izquierda y visualizador a la derecha", "Island playing music: album art on the left and visualizer on the right", "Îlot en lecture musicale : pochette à gauche et visualiseur à droite", "Ilha tocando música: capa à esquerda e visualizador à direita"],
    ["Tarjeta de notificación de un mensaje de Ana, con Responder y Marcar como leído", "Notification card for a message from Ana, with Reply and Mark as read", "Carte de notification d’un message d’Ana, avec Répondre et Marquer comme lu", "Cartão de notificação de uma mensagem da Ana, com Responder e Marcar como lida"],
    ["Tarjeta de música con la canción «Luces de neón», barra de progreso y controles", "Music card showing the track “Neon Lights”, progress bar and controls", "Carte musique avec le titre « Luces de neón », barre de progression et commandes", "Cartão de música com a faixa “Luces de neón”, barra de progresso e controles"],
    ["La isla durante una llamada, con la duración en verde", "Island during an active call, with call duration in green", "Îlot pendant un appel, avec la durée en vert", "Ilha durante uma chamada, com a duração em verde"],
    ["La isla con un temporizador en naranja", "Island showing an orange countdown timer", "Îlot affichant un minuteur orange", "Ilha com um temporizador em laranja"],
    ["Panel rápido con linterna, silencio, captura y brillo", "Quick panel with flashlight, mute, screenshot and brightness", "Panneau rapide avec lampe, silence, capture et luminosité", "Painel rápido com lanterna, silêncio, captura e brilho"],
    ["La isla en reposo con los puntos verde y naranja de cámara y micrófono en uso", "Idle island with green and orange camera and microphone dots", "Îlot au repos avec les points vert et orange de caméra et micro", "Ilha em repouso com os pontos verde e laranja de câmera e microfone em uso"],
    ["Tarjeta de temporizador con los botones Pausar y Cancelar", "Timer card with Pause and Cancel buttons", "Carte minuteur avec les boutons Pause et Annuler", "Cartão de temporizador com os botões Pausar e Cancelar"],
    ["Tarjeta de navegación: gira a la derecha en 250 metros", "Navigation card: turn right in 250 meters", "Carte de navigation : tournez à droite dans 250 mètres", "Cartão de navegação: vire à direita em 250 metros"],
    ["Notificación con un código de verificación y el botón para copiarlo", "Notification showing a verification code with a copy button", "Notification avec un code de vérification et son bouton copier", "Notificação com um código de verificação e botão para copiar"],
    ["La isla en reposo con un borde de colores", "Idle island with a colorful border", "Îlot au repos avec une bordure colorée", "Ilha em repouso com uma borda colorida"],
    ["La isla avisando de que el teléfono está cargando al 64 %", "Island showing the phone charging at 64%", "Îlot indiquant la charge du téléphone à 64 %", "Ilha avisando que o celular está carregando em 64%"],
    ["La isla dividida: música en la píldora y un temporizador en una burbuja al lado", "Split island: music in the pill and a timer bubble beside it", "Îlot divisé : musique dans la pilule et minuteur dans une bulle à côté", "Ilha dividida: música na pílula e um temporizador em uma bolha ao lado"],
    ["Asistente para calibrar la píldora alrededor de la cámara", "Wizard to calibrate the pill around the camera", "Assistant de calibrage de la pilule autour de la caméra", "Assistente para calibrar a pílula ao redor da câmera"],
    ["Pantalla de inicio de NotchSpot: la isla está funcionando", "NotchSpot home screen: the island is running", "Écran d’accueil de NotchSpot : l’îlot fonctionne", "Tela inicial do NotchSpot: a ilha está funcionando"],
    ["Pantalla de batería de NotchSpot con los modos de energía", "NotchSpot battery screen with power modes", "Écran batterie de NotchSpot avec les modes d’énergie", "Tela de bateria do NotchSpot com os modos de energia"],
    ["Pantalla de ayuda de NotchSpot con tutorial y preguntas frecuentes", "NotchSpot help screen with tutorial and FAQ", "Écran d’aide de NotchSpot avec tutoriel et FAQ", "Tela de ajuda do NotchSpot com tutorial e perguntas frequentes"],
    ["Pantalla de copia de seguridad de NotchSpot para guardar y restaurar ajustes", "NotchSpot backup screen to save and restore settings", "Écran sauvegarde de NotchSpot pour enregistrer et restaurer les réglages", "Tela de backup do NotchSpot para salvar e restaurar ajustes"]
  ];

  var LANG_INDEX = { es: 0, en: 1, fr: 2, "pt-BR": 3 };
  var BY_ES = new Map();
  for (var i = 0; i < ROWS.length; i += 1) {
    BY_ES.set(normalize(ROWS[i][0]), ROWS[i]);
  }

  function normalize(str) {
    return String(str || "").replace(/\s+/g, " ").trim();
  }

  function normalizeLang(raw) {
    var s = String(raw || "").trim().toLowerCase();
    if (!s) return "";
    if (s === "es" || s.indexOf("es-") === 0) return "es";
    if (s === "en" || s.indexOf("en-") === 0) return "en";
    if (s === "fr" || s.indexOf("fr-") === 0) return "fr";
    if (s === "pt" || s.indexOf("pt-") === 0) return "pt-BR";
    return "";
  }

  function translateDynamic(norm, lang) {
    if (lang === "es") return null;
    var m1 = norm.match(/^Detectamos Android (\d+): ya marcamos la edición recomendada para tu teléfono\.$/);
    if (m1) {
      if (lang === "en") return "Detected Android " + m1[1] + ": we highlighted the recommended edition for your phone.";
      if (lang === "fr") return "Android " + m1[1] + " détecté : nous avons sélectionné l’édition recommandée pour votre téléphone.";
      if (lang === "pt-BR") return "Detectamos Android " + m1[1] + ": já destacamos a edição recomendada para o seu celular.";
    }
    var m2 = norm.match(/^Detectamos Android (\d+): te conviene la Edición Android 8, ya marcada abajo\.$/);
    if (m2) {
      if (lang === "en") return "Detected Android " + m2[1] + ": Android 8 Edition is best for you, highlighted below.";
      if (lang === "fr") return "Android " + m2[1] + " détecté : l’Édition Android 8 est recommandée, mise en avant ci-dessous.";
      if (lang === "pt-BR") return "Detectamos Android " + m2[1] + ": recomendamos a Edição Android 8, já destacada abaixo.";
    }
    return null;
  }

  function translateText(raw, lang) {
    var norm = normalize(raw);
    if (!norm) return raw;
    if (lang === "es") return raw;
    var idx = LANG_INDEX[lang];
    if (idx === undefined) return raw;

    var row = BY_ES.get(norm);
    if (row && row[idx]) {
      var lead = raw.match(/^\s*/)[0];
      var trail = raw.match(/\s*$/)[0];
      return lead + row[idx] + trail;
    }

    var dyn = translateDynamic(norm, lang);
    if (dyn) return dyn;
    return raw;
  }

  var root = document.documentElement;
  var currentLang = normalizeLang(root.dataset.lang || root.lang) || "es";
  var origTextNodes = new WeakMap();
  var origAttrs = new WeakMap();
  var ATTRS = ["aria-label", "title", "alt", "data-nav-label"];
  var origTitle = document.title;
  var descMeta = document.querySelector('meta[name="description"]');
  var origDesc = descMeta ? descMeta.getAttribute("content") || "" : "";
  var observer = null;

  function shouldSkipElement(el) {
    if (!el) return true;
    var tag = el.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "CODE" || tag === "NOSCRIPT") return true;
    if (el.hasAttribute && el.hasAttribute("data-no-i18n")) return true;
    return false;
  }

  function translateTextNode(node) {
    if (!node || node.nodeType !== 3) return;
    if (shouldSkipElement(node.parentElement)) return;
    var val = node.nodeValue || "";
    if (!normalize(val)) return;
    if (!origTextNodes.has(node)) {
      origTextNodes.set(node, val);
    }
    var base = origTextNodes.get(node);
    var next = currentLang === "es" ? base : translateText(base, currentLang);
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateElementAttrs(el) {
    if (!el || el.nodeType !== 1 || shouldSkipElement(el)) return;
    var map = origAttrs.get(el);
    for (var k = 0; k < ATTRS.length; k += 1) {
      var attr = ATTRS[k];
      if (!el.hasAttribute(attr)) continue;
      var cur = el.getAttribute(attr) || "";
      if (!normalize(cur)) continue;
      if (!map) {
        map = {};
        origAttrs.set(el, map);
      }
      if (!(attr in map)) {
        map[attr] = cur;
      }
      var next = currentLang === "es" ? map[attr] : translateText(map[attr], currentLang);
      if (cur !== next) el.setAttribute(attr, next);
    }
  }

  function walkTree(startNode) {
    if (!startNode) return;
    if (startNode.nodeType === 3) {
      translateTextNode(startNode);
      return;
    }
    if (startNode.nodeType !== 1 || shouldSkipElement(startNode)) return;
    translateElementAttrs(startNode);
    var walker = document.createTreeWalker(startNode, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (n.nodeType === 1 && shouldSkipElement(n)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeType === 3) translateTextNode(node);
      else if (node.nodeType === 1) translateElementAttrs(node);
    }
  }

  function syncPickers() {
    var meta = LOCALES[currentLang] || LOCALES.es;
    document.querySelectorAll("[data-lang-code]").forEach(function (el) {
      el.textContent = meta.code;
    });
    document.querySelectorAll("[data-lang-option]").forEach(function (btn) {
      var isOn = btn.getAttribute("data-lang-option") === currentLang;
      btn.setAttribute("aria-selected", isOn ? "true" : "false");
    });
    document.querySelectorAll("[data-lang-mobile]").forEach(function (btn) {
      var isOn = btn.getAttribute("data-lang-mobile") === currentLang;
      btn.setAttribute("aria-pressed", isOn ? "true" : "false");
    });
  }

  function setLang(nextRaw, opts) {
    var next = normalizeLang(nextRaw) || "es";
    if (SUPPORTED.indexOf(next) === -1) next = "es";
    var persist = !opts || opts.persist !== false;

    currentLang = next;
    root.lang = LOCALES[next].tag;
    root.dataset.lang = next;

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
    }

    if (observer) observer.disconnect();

    document.title = next === "es" ? origTitle : translateText(origTitle, next);
    if (descMeta && origDesc) {
      descMeta.setAttribute("content", next === "es" ? origDesc : translateText(origDesc, next));
    }

    walkTree(document.body);
    syncPickers();

    root.dispatchEvent(new CustomEvent("ns:langchange", {
      detail: { lang: next, videoLang: LOCALES[next].video }
    }));

    if (observer) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  /* ---------- Selector de idioma MD3E (dropdown + móvil) ---------- */
  function bindPickers() {
    document.querySelectorAll("[data-lang-picker]").forEach(function (picker) {
      var btn = picker.querySelector("[data-lang-trigger]");
      var menu = picker.querySelector("[data-lang-menu]");
      var options = Array.prototype.slice.call(picker.querySelectorAll("[data-lang-option]"));
      if (!btn || !menu || !options.length) return;

      function setOpen(open, returnFocus) {
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        menu.classList.toggle("is-open", open);
        if (open) {
          var active = options.find(function (o) { return o.getAttribute("aria-selected") === "true"; }) || options[0];
          active.focus();
        } else if (returnFocus) {
          btn.focus();
        }
      }

      btn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        var isOpen = btn.getAttribute("aria-expanded") === "true";
        setOpen(!isOpen, false);
      });

      options.forEach(function (opt, idx) {
        opt.addEventListener("click", function () {
          setLang(opt.getAttribute("data-lang-option"), { persist: true });
          setOpen(false, true);
        });
        opt.addEventListener("keydown", function (ev) {
          if (ev.key === "ArrowDown") {
            ev.preventDefault();
            options[(idx + 1) % options.length].focus();
          } else if (ev.key === "ArrowUp") {
            ev.preventDefault();
            options[(idx - 1 + options.length) % options.length].focus();
          } else if (ev.key === "Escape") {
            ev.preventDefault();
            setOpen(false, true);
          } else if (ev.key === "Home") {
            ev.preventDefault();
            options[0].focus();
          } else if (ev.key === "End") {
            ev.preventDefault();
            options[options.length - 1].focus();
          }
        });
      });

      document.addEventListener("click", function (ev) {
        if (!picker.contains(ev.target) && btn.getAttribute("aria-expanded") === "true") {
          setOpen(false, false);
        }
      });

      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
          setOpen(false, true);
        }
      });
    });

    document.querySelectorAll("[data-lang-mobile]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLang(btn.getAttribute("data-lang-mobile"), { persist: true });
      });
    });
  }

  window.nsI18n = {
    locales: LOCALES,
    getLang: function () { return currentLang; },
    getVideoLang: function () { return (LOCALES[currentLang] || LOCALES.es).video; },
    setLang: setLang,
    t: function (esText) { return currentLang === "es" ? esText : translateText(esText, currentLang); }
  };

  function boot() {
    observer = new MutationObserver(function (mutations) {
      if (currentLang === "es") return;
      observer.disconnect();
      mutations.forEach(function (m) {
        m.addedNodes.forEach(walkTree);
      });
      observer.observe(document.body, { childList: true, subtree: true });
    });

    bindPickers();
    setLang(currentLang, { persist: false });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
