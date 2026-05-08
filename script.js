/*
  script.js — CV Lucas Moreau
  Projet Programmation Web 2 — L2 Informatique
  --
  Ce fichier contient :
  - jQuery : animation des skills, accordéon formation, validation formulaire
  - React (via CDN + Babel) : section Projets avec 3 composants fonctionnels
*/


/* ============================================================
   PARTIE JQUERY
   ============================================================ */

$(document).ready(function () {

  /* --- 1. Animation des barres de compétences --- */
  // On déclenche l'animation quand la section skills devient visible
  function animerSkills() {
    var $section = $('#skills');
    if ($section.length === 0) return;

    var offsetTop = $section.offset().top;
    var scrollPos = $(window).scrollTop() + $(window).height();

    if (scrollPos > offsetTop + 50) {
      $('.skill-fill').each(function () {
        var niveau = $(this).data('level');
        $(this).animate({ width: niveau + '%' }, 900);
      });
      // On retire l'écouteur pour pas rejouer l'animation à chaque scroll
      $(window).off('scroll.skills');
    }
  }

  $(window).on('scroll.skills', animerSkills);
  // On essaie aussi au chargement si la section est déjà visible
  animerSkills();


  /* --- 2. Accordéon Formation --- */
  $('.accordion-header').on('click', function () {
    var $header = $(this);
    var $body = $header.next('.accordion-body');
    var estOuvert = $header.hasClass('active');

    // Fermer tous les items ouverts
    $('.accordion-header').removeClass('active');
    $('.accordion-body').slideUp(250);

    // Si l'item cliqué était fermé, on l'ouvre
    if (!estOuvert) {
      $header.addClass('active');
      $body.slideDown(250);
    }
  });

  // Ouvrir le premier par défaut
  $('.accordion-header').first().trigger('click');


  /* --- 3. Validation du formulaire contact --- */
  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    var valide = true;

    // Réinitialiser les messages d'erreur
    $('.error-msg').text('');
    $('.form-group input, .form-group textarea').removeClass('input-error');

    // Vérif champ Nom
    var nom = $.trim($('#nom').val());
    if (nom === '') {
      $('#error-nom').text('Le nom est obligatoire.');
      $('#nom').addClass('input-error');
      valide = false;
    } else if (nom.length < 2) {
      $('#error-nom').text('Minimum 2 caractères.');
      $('#nom').addClass('input-error');
      valide = false;
    }

    // Vérif champ Email
    var email = $.trim($('#email').val());
    var regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
      $('#error-email').text("L'email est obligatoire.");
      $('#email').addClass('input-error');
      valide = false;
    } else if (!regexEmail.test(email)) {
      $('#error-email').text('Adresse email invalide.');
      $('#email').addClass('input-error');
      valide = false;
    }

    // Vérif champ Message
    var message = $.trim($('#message').val());
    if (message === '') {
      $('#error-message').text('Le message est obligatoire.');
      $('#message').addClass('input-error');
      valide = false;
    } else if (message.length < 10) {
      $('#error-message').text('Le message est trop court (10 caractères min).');
      $('#message').addClass('input-error');
      valide = false;
    }

    // Si tout est bon
    if (valide) {
      $('#contact-form').hide();
      $('#form-success').fadeIn(400);
    }
  });

  // Effacer l'erreur dès que l'utilisateur retape dans le champ
  $('.form-group input, .form-group textarea').on('input', function () {
    $(this).removeClass('input-error');
    var id = $(this).attr('id');
    $('#error-' + id).text('');
  });

});


/* ============================================================
   PARTIE REACT — Section Projets
   3 composants fonctionnels avec props :
   - TagBadge
   - ProjetCard
   - ProjetsList (composant principal monté)
   ============================================================ */

// Données des projets
const projetsData = [
  {
    id: 1,
    titre: "Gestion simple des tâches",
    description: "Petite application web permettant d'ajouter, modifier et supprimer des tâches avec sauvegarde locale dans le navigateur via localStorage.",
    tags: ["HTML", "CSS", "JavaScript", "jQuery"],
    lien: "#",
    categorie: "web"
  },
  {
    id: 2,
    titre: "CV personnel interactif",
    description: "Site web personnel présentant mon profil, mes compétences, ma formation et mes projets avec animations jQuery et composants React dynamiques.",
    tags: ["HTML", "CSS", "jQuery", "React"],
    lien: "#",
    categorie: "web"
  }
];


/* --- Composant 1 : TagBadge --- */
// Affiche un tag coloré pour les technos d'un projet
function TagBadge({ nom }) {
  return (
    <span className="projet-tag">{nom}</span>
  );
}


/* --- Composant 2 : ProjetCard --- */
// Affiche la carte d'un projet avec ses tags et son lien
function ProjetCard({ projet }) {
  return (
    <div className="projet-card">
      <h3>{projet.titre}</h3>
      <p>{projet.description}</p>
      <div className="projet-tags">
        {projet.tags.map((tag) => (
          <TagBadge key={tag} nom={tag} />
        ))}
      </div>
      <a href={projet.lien} target="_blank" rel="noopener noreferrer">
        → Voir sur GitHub
      </a>
    </div>
  );
}


/* --- Composant 3 : ProjetsList --- */
// Composant principal : gère le filtre et affiche la liste de projets
function ProjetsList({ projets }) {
  const [filtreActif, setFiltreActif] = React.useState("tous");

  const categories = [
    { valeur: "tous", label: "Tous" },
    { valeur: "web",  label: "Web" }
  ];

  const projetsFiltres = filtreActif === "tous"
    ? projets
    : projets.filter((p) => p.categorie === filtreActif);

  return (
    <div>
      {/* Boutons de filtre */}
      <div className="projets-filtres">
        {categories.map((cat) => (
          <button
            key={cat.valeur}
            className={"filtre-btn" + (filtreActif === cat.valeur ? " actif" : "")}
            onClick={() => setFiltreActif(cat.valeur)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Nombre de projets affichés */}
      <p className="projet-count">
        {projetsFiltres.length} projet{projetsFiltres.length > 1 ? "s" : ""} affiché{projetsFiltres.length > 1 ? "s" : ""}
      </p>

      {/* Grille de cartes */}
      <div className="projets-grid">
        {projetsFiltres.map((projet) => (
          <ProjetCard key={projet.id} projet={projet} />
        ))}
      </div>
    </div>
  );
}


/* --- Montage du composant React dans le DOM --- */
const conteneur = document.getElementById('react-projets');
if (conteneur) {
  const racine = ReactDOM.createRoot(conteneur);
  racine.render(<ProjetsList projets={projetsData} />);
}