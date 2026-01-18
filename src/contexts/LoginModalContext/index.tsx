import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";
import { Modal } from "../../components/common";
import { LoginForm } from "../../components/entities";
import { useAuth } from "../AuthContext";

type LoginModalContextType = {
    validateLogin: () => boolean;
    openLoginModal: () => void;
    closeLoginModal: () => void;
    isOpen: boolean;
};

const LoginModalContext = createContext<LoginModalContextType | undefined>(
    undefined
);

export const LoginModalProvider = ({ children }: { children: ReactNode }) => {
    const { isAuthenticated } = useAuth();
    const [modalState, setModalState] = useState(false);

    const openLoginModal = () => setModalState(true);
    const closeLoginModal = () => setModalState(false);


    const validateLogin = () => {
        if (!isAuthenticated) {
            openLoginModal();
            return false;
        }
        return true;
    };

    return (
        <LoginModalContext.Provider
            value={{
                validateLogin,
                openLoginModal,
                closeLoginModal,
                isOpen: modalState,
            }}
        >
            {children}

            <Modal isOpen={modalState} onClose={closeLoginModal}>
                <LoginForm />
            </Modal>
        </LoginModalContext.Provider>
    );
};

export const useLoginModal = () => {
    const ctx = useContext(LoginModalContext);
    if (!ctx) {
        throw new Error(
            "useLoginModal must be used within LoginModalProvider"
        );
    }
    return ctx;
};
