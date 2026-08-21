import { useState } from "react";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleImage = (file) => {
    if (!file) return;

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const detectBreed = async () => {
    if (!image) {
      alert("Please upload an image first");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await fetch(
        "http://localhost:5000/api/detect",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setResult(data);

    } catch (error) {
      console.error(error);
      alert("Something went wrong while detecting the breed.");
    }

    setLoading(false);
  };

  return (
    <div style={styles.app}>

      {/* NAVBAR */}

      <nav style={styles.navbar}>

        <div style={styles.logo}>
          🐄 <span>PASHUVID</span>
          <small>INDIA</small>
        </div>

        <div style={styles.navLinks}>
          <button>🏠 Home</button>
          <button style={styles.active}>🔍 Breed Detector</button>
          <button>📖 Encyclopedia</button>
        </div>

      </nav>


      {/* MAIN */}

      <main style={styles.container}>

        <div style={styles.headingIcon}>
          🔍
        </div>

        <h1 style={styles.title}>
          BREED DETECTOR
        </h1>

        <p style={styles.subtitle}>
          Upload a clear photo of any Indian cattle or buffalo —
          AI will identify the breed instantly.
        </p>


        {/* UPLOAD AREA */}

        <div
          style={styles.uploadBox}
          onClick={() =>
            document.getElementById("fileInput").click()
          }
        >

          {preview ? (

            <img
              src={preview}
              alt="Animal preview"
              style={styles.preview}
            />

          ) : (

            <>
              <div style={styles.camera}>
                📷
              </div>

              <h3 style={styles.uploadText}>
                Drag & drop or click to upload
              </h3>

              <p style={styles.fileText}>
                JPG, PNG, WEBP supported
              </p>
            </>

          )}

        </div>


        <input
          id="fileInput"
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) =>
            handleImage(e.target.files[0])
          }
        />


        {/* BUTTON */}

        {image && (
          <button
            onClick={detectBreed}
            style={styles.detectButton}
            disabled={loading}
          >
            {loading
              ? "🔄 Analyzing..."
              : "🔍 Detect Breed"}
          </button>
        )}


        {/* RESULT */}

        {result && (

          <div style={styles.resultCard}>

            <div style={styles.resultHeader}>
              <span>✨ AI DETECTION RESULT</span>

              <span style={styles.confidence}>
                {result.confidence}% confidence
              </span>
            </div>


            <h2 style={styles.breed}>
              {result.breed}
            </h2>


            <div style={styles.tags}>

              <span style={styles.tag}>
                🐄 {result.animal}
              </span>

              <span style={styles.tag}>
                📍 {result.region}
              </span>

            </div>


            <p style={styles.description}>
              {result.description}
            </p>


            <h3 style={styles.characteristicTitle}>
              Key Characteristics
            </h3>

            <ul style={styles.list}>

              {result.characteristics?.map(
                (item, index) => (
                  <li key={index}>
                    {item}
                  </li>
                )
              )}

            </ul>

          </div>

        )}

      </main>

    </div>
  );
}


const styles = {

  app: {
    minHeight: "100vh",
    background: "#080907",
    color: "#eee8d5",
    fontFamily: "Arial, sans-serif"
  },

  navbar: {
    height: "70px",
    borderBottom: "1px solid #292a1c",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 7%",
    background: "#0b0c09"
  },

  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontWeight: "bold",
    color: "#d6b96b"
  },

  navLinks: {
    display: "flex",
    gap: "10px"
  },

  active: {
    border: "1px solid #d6b96b !important"
  },

  navButton: {
    background: "transparent"
  },

  container: {
    width: "85%",
    maxWidth: "1100px",
    margin: "50px auto",
    textAlign: "center"
  },

  headingIcon: {
    fontSize: "30px"
  },

  title: {
    color: "#e5c875",
    letterSpacing: "2px",
    margin: "8px 0"
  },

  subtitle: {
    color: "#817d68",
    fontSize: "14px"
  },

  uploadBox: {
    marginTop: "35px",
    minHeight: "260px",
    border: "1px dashed #4b4a29",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    background: "#0d0e0b",
    padding: "20px"
  },

  camera: {
    fontSize: "42px",
    marginBottom: "10px"
  },

  uploadText: {
    color: "#a8a38e",
    fontSize: "14px"
  },

  fileText: {
    color: "#656252",
    fontSize: "12px"
  },

  preview: {
    maxWidth: "100%",
    maxHeight: "300px",
    borderRadius: "10px",
    objectFit: "contain"
  },

  detectButton: {
    marginTop: "25px",
    padding: "13px 30px",
    borderRadius: "8px",
    border: "1px solid #c6a94c",
    background: "#a68b32",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer"
  },

  resultCard: {
    marginTop: "35px",
    textAlign: "left",
    padding: "25px",
    borderRadius: "12px",
    border: "1px solid #3b3a22",
    background: "#10110d"
  },

  resultHeader: {
    display: "flex",
    justifyContent: "space-between",
    color: "#cdb766",
    fontSize: "12px"
  },

  confidence: {
    background: "#18351e",
    padding: "5px 10px",
    borderRadius: "20px",
    color: "#76bd82"
  },

  breed: {
    color: "#e4c871",
    fontSize: "30px",
    marginBottom: "10px"
  },

  tags: {
    display: "flex",
    gap: "10px",
    marginBottom: "15px"
  },

  tag: {
    padding: "6px 12px",
    borderRadius: "20px",
    background: "#1b1c14",
    color: "#aaa486",
    fontSize: "12px"
  },

  description: {
    color: "#aaa797",
    lineHeight: "1.7"
  },

  characteristicTitle: {
    color: "#d6bd6a"
  },

  list: {
    color: "#aaa797",
    lineHeight: "2"
  }

};

export default App;