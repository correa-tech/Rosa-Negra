export default function App() {
  return (
    <div
      style={{
        background: "#0d0d0d",
        color: "#e8e8e2",
        fontFamily: "'Outfit', sans-serif",
        minHeight: "100vh",
      }}
    >

      {/* cabeçalho */}
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "28px 40px",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}>
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "11px",
          letterSpacing: "0.4em",
          textTransform: "uppercase",
          color: "#e8e8e2",
        }}>
          Rosa Negra
        </span>
        <div style={{ display: "flex", gap: "32px" }}>
          {["trabalhos", "sobre", "contato"].map(l => (
            <a
              key={l}
              href={`#${l}`}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "#7a7a74",
                textDecoration: "none",
              }}
            >
              {l}
            </a>
          ))}
        </div>
      </header>

      {/* hero */}
      <section style={{ position: "relative", height: "92vh", overflow: "hidden" }}>
        <img
          src="/src/resource/teste.jpeg"
          alt="tatuador trabalhando"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            filter: "grayscale(100%) brightness(0.45)",
            display: "block",
          }}
        />
        <div style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "60px 40px",
        }}>
          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(64px, 13vw, 160px)",
            fontWeight: 900,
            lineHeight: 0.88,
            margin: 0,
            color: "#e8e8e2",
            letterSpacing: "-0.02em",
          }}>
            Rosa
            <br />
            <span style={{ color: "transparent", WebkitTextStroke: "1.5px #e8e8e2" }}>
              Negra.
            </span>
          </h1>
          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "14px",
            color: "#7a7a74",
            marginTop: "24px",
            fontWeight: 300,
            letterSpacing: "0.02em",
          }}>
          </p>
        </div>
      </section>

      {/* frase */}
      <section style={{ padding: "80px 40px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <p style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(22px, 3.5vw, 40px)",
          fontWeight: 400,
          fontStyle: "italic",
          color: "#7a7a74",
          maxWidth: "700px",
          lineHeight: 1.5,
          margin: 0,
        }}>
          "Não faço cópia. Não faço flash. Cada trabalho começa do zero — da conversa, do rascunho,{" "}
          <span style={{ color: "#e8e8e2" }}>da pele.</span>"
        </p>
      </section>

      {/* trabalhos */}
      <section id="trabalhos" style={{ padding: "80px 40px 40px" }}>
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "32px",
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          color: "#7a7a74",
          display: "block",
          marginBottom: "40px",
        }}>
          portfólio
        </span>

        {/* grade principal */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gridTemplateRows: "auto auto", gap: "4px" }}>

          {/* grande esquerda */}
          <div style={{ gridColumn: "1 / 2", gridRow: "1 / 3", background: "#1a1a1a", overflow: "hidden" }}>
            <img
              src="/src/resource/1786650276146-4d0fded1-9961-4965-9f27-488e220ae3e1.png"
              alt="blackwork corporal"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(60%)", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>

          {/* topo direita */}
          <div style={{ gridColumn: "2 / 3", background: "#1a1a1a", overflow: "hidden", aspectRatio: "4/3" }}>
            <img
              src="/src/resource/1786650272857-c96bf2ac-af3e-4291-a2af-60982c311c28.png"
              alt="tatuagem tribal"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(50%)", transition: "transform 0.6s ease"}}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>

          {/* topo extrema direita */}
          <div style={{ gridColumn: "3 / 4", background: "#1a1a1a", overflow: "hidden", aspectRatio: "4/3" }}>
            <img
              src="/src/resource/1786650274221-123283a6-5520-45f0-8f38-5c71339d7224.png"
              alt="tatuagem floral"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(60%)", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>

          {/* baixo centro */}
          <div style={{ gridColumn: "2 / 3", background: "#1a1a1a", overflow: "hidden", aspectRatio: "3/3" }}>
            <img
              src="/src/resource/hero.jpeg"
              alt="artista tatuando"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(60%)", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>

          {/* baixo direita: bloco vermelho + texto */}
          <div style={{
            gridColumn: "3 / 4",
            background: "#6b0f0f",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "28px",
            aspectRatio: "3/3",
          }}>
            <p style={{ color: "#e8e8e2", fontSize: "24px", fontWeight: 300, lineHeight: 1.6, margin: 0 }}>
              Blackwork, fineline e geometria. Especialista em mangas e trabalhos grandes.
            </p>
            <a
              href="#contato"
              style={{
                marginTop: "16px",
                fontFamily: "'DM Mono', monospace",
                fontSize: "16px",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: "#e8e8e2",
                textDecoration: "none",
                borderBottom: "1px solid rgba(232,232,226,0.4)",
                paddingBottom: "2px",
                alignSelf: "flex-start",
                transition: "transform 0.6s ease",
              }}
            >
              agendar →
            </a>
          </div>
        </div>

        {/* segunda fileira */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr", gap: "4px", marginTop: "4px" }}>
          <div style={{ background: "#1a1a1a", overflow: "hidden", aspectRatio: "12/12" }}>
            <img
              src="/src/resource/heoteste.jpeg"
              alt="tatuagem flor vermelha"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(50%)", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
          <div style={{ background: "#1a1a1a", overflow: "hidden", aspectRatio: "12/12" }}>
            <img
              src="/src/resource/1786650280955-29734239-6b42-43cd-8b53-1f82c10a3c27.jpeg"
              alt="detalhe de tatuagem"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(50%)", transition: "transform 0.6s ease" }}
              onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
              onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            />
          </div>
        </div>

        <p style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: "11px",
          color: "#7a7a74",
          marginTop: "20px",
          letterSpacing: "0.1em",
        }}>
          @lucasferreira.ink
        </p>
      </section>

      {/* o espaço */}
      <section id="espaco" style={{ padding: "80px 40px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}>
          <div>
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "#7a7a74",
              display: "block",
              marginBottom: "28px",
            }}>
              o espaço
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(36px, 5vw, 56px)",
              fontWeight: 900,
              lineHeight: 1,
              color: "#e8e8e2",
              margin: "0 0 32px",
            }}>
              Um lugar<br />
              <em style={{ fontStyle: "italic", fontWeight: 400, color: "#7a7a74" }}>tranquilo.</em>
            </h2>
            <p style={{ color: "#7a7a74", fontSize: "14px", fontWeight: 300, lineHeight: 1.9, margin: "0 0 16px" }}>
              Sessão por sessão, um cliente por vez. Nada de estúdio cheio, nada de pressa.
              O espaço foi montado pra que você se sinta à vontade enquanto a gente trabalha.
            </p>
            <p style={{ color: "#7a7a74", fontSize: "14px", fontWeight: 300, lineHeight: 1.9, margin: "0 0 16px" }}>
              Material descartável em tudo que é possível, autoclave no que não é.
              Higiene não é diferencial — é básico.
            </p>
            <p style={{ color: "#e8e8e2", fontSize: "13px", fontWeight: 300, lineHeight: 1.6, margin: 0, borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: "20px" }}>
              Pinheiros, São Paulo &nbsp;·&nbsp; Ter–Sáb, 11h–20h
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <div style={{ background: "#1a1a1a", overflow: "hidden", aspectRatio: "4/3" }}>
              <img
                src="https://images.unsplash.com/photo-1760877611905-0f885a3ce551?w=800&h=600&fit=crop&auto=format"
                alt="fachada do estúdio"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(70%)" }}
              />
            </div>
            <div style={{ background: "#1a1a1a", overflow: "hidden", aspectRatio: "16/9" }}>
              <img
                src="https://images.unsplash.com/photo-1775567950587-f8440ec16499?w=800&h=450&fit=crop&auto=format"
                alt="interior do estúdio"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(70%)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* sobre */}
      <section id="sobre" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
          <div style={{ background: "#1a1a1a", overflow: "hidden", minHeight: "600px" }}>
            <img
              src="https://images.unsplash.com/photo-1783973190331-53d4db4f697f?w=700&h=900&fit=crop&auto=format"
              alt="Lucas Ferreira"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(50%)" }}
            />
          </div>
          <div style={{
            padding: "80px 60px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}>
            <span style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "#7a7a74",
              display: "block",
              marginBottom: "28px",
            }}>
              sobre
            </span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(40px, 5vw, 64px)",
              fontWeight: 900,
              lineHeight: 1,
              color: "#e8e8e2",
              margin: "0 0 36px",
            }}>
              Lucas<br />Ferreira.
            </h2>
            <p style={{ color: "#7a7a74", fontSize: "15px", fontWeight: 300, lineHeight: 1.9, margin: "0 0 20px" }}>
              Comecei tatuando em casa em 2010, com material improvisado e muita vontade. Hoje tenho estúdio próprio, mas o processo não mudou: cada cliente é uma conversa, cada conversa vira um projeto único.
            </p>
            <p style={{ color: "#7a7a74", fontSize: "15px", fontWeight: 300, lineHeight: 1.9, margin: "0 0 40px" }}>
              Trabalho com blackwork pesado, fineline e geometria. Prefiro mangas e trabalhos grandes. Não faço nada com pressa e não aceito tudo — prefiro poucos trabalhos que me orgulhem.
            </p>
            <a
              href="#contato"
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: "#e8e8e2",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                borderBottom: "1px solid rgba(232,232,226,0.2)",
                paddingBottom: "6px",
                alignSelf: "flex-start",
              }}
            >
              marcar conversa →
            </a>
          </div>
        </div>
      </section>

      {/* contato */}
      <section id="contato" style={{
        padding: "100px 40px",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "80px",
        alignItems: "start",
      }}>
        <div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(40px, 6vw, 72px)",
            fontWeight: 900,
            lineHeight: 1,
            color: "#e8e8e2",
            margin: "0 0 32px",
          }}>
            Manda<br />
            <em style={{ fontStyle: "italic", fontWeight: 400, color: "#7a7a74" }}>sua ideia.</em>
          </h2>
          <p style={{ color: "#7a7a74", fontSize: "14px", fontWeight: 300, lineHeight: 1.9, maxWidth: "360px" }}>
            Me conta o que você quer, onde no corpo, tamanho aproximado. Qualquer referência ajuda. Respondo em até um dia.
          </p>
          <div style={{ marginTop: "48px", display: "flex", flexDirection: "column", gap: "16px" }}>
            {[
              ["whatsapp", "+55 11 99999-0000"],
              ["instagram", "@lucasferreira.ink"],
              ["endereço", "R. dos Pinheiros, 482 — SP"],
              ["horário", "Ter a Sáb, 11h–20h"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", gap: "24px", alignItems: "baseline", borderBottom: "1px solid rgba(255,255,255,0.06)", paddingBottom: "16px" }}>
                <span style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "#7a7a74",
                  minWidth: "80px",
                }}>
                  {k}
                </span>
                <span style={{ color: "#e8e8e2", fontSize: "14px", fontWeight: 300 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={e => e.preventDefault()} style={{ paddingTop: "8px" }}>
          {[
            { id: "nome", label: "nome", placeholder: "como te chamam", type: "text" },
            { id: "tel", label: "whatsapp", placeholder: "+55 11 00000-0000", type: "tel" },
            { id: "ref", label: "referência", placeholder: "estilo, onde, tamanho...", type: "text" },
          ].map(f => (
            <div key={f.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "20px", marginBottom: "20px" }}>
              <label htmlFor={f.id} style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.35em",
                textTransform: "uppercase",
                color: "#7a7a74",
                display: "block",
                marginBottom: "10px",
              }}>
                {f.label}
              </label>
              <input
                id={f.id}
                type={f.type}
                placeholder={f.placeholder}
                style={{
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "#e8e8e2",
                  fontSize: "15px",
                  fontWeight: 300,
                  width: "100%",
                  fontFamily: "'Outfit', sans-serif",
                }}
              />
            </div>
          ))}
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "20px", marginBottom: "32px" }}>
            <label htmlFor="msg" style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "10px",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#7a7a74",
              display: "block",
              marginBottom: "10px",
            }}>
              ideia
            </label>
            <textarea
              id="msg"
              rows={4}
              placeholder="me conta o que você tem em mente"
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#e8e8e2",
                fontSize: "15px",
                fontWeight: 300,
                width: "100%",
                resize: "none",
                fontFamily: "'Outfit', sans-serif",
              }}
            />
          </div>
          <button
            type="submit"
            style={{
              background: "#6b0f0f",
              border: "none",
              color: "#e8e8e2",
              padding: "16px 40px",
              fontFamily: "'DM Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            enviar →
          </button>
        </form>
      </section>

      {/* rodapé */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "24px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "#7a7a74", letterSpacing: "0.2em" }}>
          © 2026 Lucas Ferreira
        </span>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "#7a7a74", letterSpacing: "0.2em" }}>
          São Paulo
        </span>
      </footer>

    </div>
  );
}
