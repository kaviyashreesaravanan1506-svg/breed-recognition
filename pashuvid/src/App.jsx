import { useState } from "react";

function App() {
  const [image, setImage] = useState(null);

  const handleImage = (event) => {
    const file = event.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#080907",
        color: "#eee8d5",
        fontFamily: "Arial",
        paddingBottom: "50px",
      }}
    >
      {/* Navbar */}
      <nav
        style={{
          height: "70px",
          borderBottom: "1px solid #292a1c",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 7%",
        }}
      >
        <h2 style={{ color: "#d6b96b" }}>
          🐄 PASHUVID
        </h2>

        <div>
          <span style={{ margin: "15px" }}>🏠 Home</span>
          <span
            style={{
              margin: "15px",
              border: "1px solid #a99146",
              padding: "10px",
              borderRadius: "7px",
              color: "#d9c16e",
            }}
          >
            🔍 Breed Detector
          </span>
          <span style={{ margin: "15px" }}>
            📖 Encyclopedia
          </span>
        </div>
      </nav>

      {/* Main */}
      <main
        style={{
          width: "80%",
          maxWidth: "1000px",
          margin: "60px auto",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: "35px" }}>🔍</div>

        <h1
          style={{
            color: "#e5c875",
            letterSpacing: "2px",
          }}
        >
          BREED DETECTOR
        </h1>

        <p style={{ color: "#817d68" }}>
          Upload a clear photo of any Indian cattle or buffalo —
          AI will identify the breed instantly.
        </p>

        {/* Upload */}
        <label
          style={{
            marginTop: "40px",
            minHeight: "250px",
            border: "1px dashed #4b4a29",
            borderRadius: "12px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            background: "#0d0e0b",
            padding: "20px",
          }}
        >
          {image ? (
            <img
              src={image}
              alt="Animal"
              style={{
                maxWidth: "100%",
                maxHeight: "300px",
                borderRadius: "10px",
              }}
            />
          ) : (
            <>
              <div style={{ fontSize: "45px" }}>📷</div>

              <h3 style={{ color: "#aaa38e" }}>
                Drag & drop or click to upload
              </h3>

              <p style={{ color: "#656252" }}>
                JPG, PNG, WEBP supported
              </p>
            </>
          )}

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            style={{ display: "none" }}
          />
        </label>

        {/* Detect button */}
        {image && (
          <button
            style={{
              marginTop: "25px",
              padding: "13px 30px",
              borderRadius: "8px",
              border: "none",
              background: "#a68b32",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            🔍 Detect Breed
          </button>
        )}
      </main>
    </div>
  );
}

export default App;