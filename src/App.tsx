import Spline from "@splinetool/react-spline";
import { motion } from "framer-motion";

export default function App() {
  return (
    <main
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        background: "#111",
      }}
    >
      <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />

      <motion.section
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
          position: "absolute",
          top: "50%",
          left: "8%",
          transform: "translateY(-50%)",
          maxWidth: 480,
          color: "#fff",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          style={{
            display: "inline-block",
            marginBottom: 16,
            fontSize: 14,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Experiência 3D interativa
        </motion.span>

        <h1 style={{ fontSize: 56, lineHeight: 1.1, margin: 0 }}>
          Motion com propósito visual
        </h1>

        <p style={{ fontSize: 18, lineHeight: 1.6, marginTop: 20 }}>
          A animação ajuda a guiar a atenção do usuário, destacar informações
          importantes e deixar a experiência mais fluida.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            marginTop: 24,
            padding: "14px 24px",
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            fontWeight: 700,
          }}
        >
          Explorar projeto
        </motion.button>
      </motion.section>
    </main>
  );
}
