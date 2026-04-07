import { NavLink } from "react-router"
import "./header.css"

export default function Header() {
  //On utilise le composant Link qui viendra remplacer le <a>
  // L'attribut to remplace l'attr href
  // Le NavLink permet d'ajouter automatiquement la class "active" au lien selectionné par l'utilisateur
  //UNIQUEMENT pour le maillage interne
  return (
    <header>
      <NavLink to="/">My super app</NavLink>
      <nav>
        <ul>
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}
