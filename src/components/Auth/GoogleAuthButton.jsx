import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth, db } from "../../firebaseConfig";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const GoogleAuthButton = () => {
  const navigate = useNavigate();
  const provider = new GoogleAuthProvider();

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const userRef = doc(db, "users", result.user.uid);
      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        await setDoc(userRef, {
          email: result.user.email,
          plan: "Free",
          isActive: 'true',
          name: "",
          subscriptions: [],
          uid: result.user.uid,
        role: '',
        createdAt: new Date(),
        });
      }

      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Google login failed!");
    }
  };

  return (
    <button onClick={handleGoogleLogin} className="btn-google">
      <img src="/google-icon.svg" alt="Google" /> Continue with Google
    </button>
  );
};

export default GoogleAuthButton;
