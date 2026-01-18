import { faArrowRightToBracket, faToggleOff } from "@fortawesome/free-solid-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import styles from './styles.module.css'
import ROUTES from "../../../routes"
import { Link } from "react-router-dom"
import { useAuth } from "../../../contexts"

export const Header = () => {
    const { isAuthenticated, logout } = useAuth()

    return (
        <div className={styles.wrapper}>
            <Link to={ROUTES.HOME}>
                <div className={styles.itemWrapper}>
                    <FontAwesomeIcon icon={faToggleOff} />
                    foo-rum
                </div>
            </Link>

            {isAuthenticated ? <div className={styles.itemWrapper} onClick={logout}>
                Logout
                <FontAwesomeIcon icon={faArrowRightToBracket} />
            </div> :
                <Link to={ROUTES.LOGIN}>
                    <div className={styles.itemWrapper}>
                        Login
                        <FontAwesomeIcon icon={faArrowRightToBracket} />
                    </div>
                </Link>}
        </div>
    )
}
