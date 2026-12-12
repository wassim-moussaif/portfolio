import type { SystemId } from "@/data/portfolio";

interface SystemWireframeProps {
  variant: "hero" | SystemId;
  className?: string;
}

export function SystemWireframe({ variant, className = "" }: SystemWireframeProps) {
  switch (variant) {
    case "hero":
      return (
        <svg
          viewBox="0 0 1376 620"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
          className={className}
        >
          <rect width="1376" height="620" fill="#000000" />
          <g stroke="#1D1D1D" strokeWidth="1">
            <line x1="0" y1="124" x2="1376" y2="124" />
            <line x1="0" y1="248" x2="1376" y2="248" />
            <line x1="0" y1="372" x2="1376" y2="372" />
            <line x1="0" y1="496" x2="1376" y2="496" />
            <line x1="344" y1="0" x2="344" y2="620" />
            <line x1="688" y1="0" x2="688" y2="620" />
            <line x1="1032" y1="0" x2="1032" y2="620" />
          </g>
          <g stroke="#3A3A3A" strokeWidth="1">
            <rect x="740" y="96" width="160" height="88" />
            <rect x="740" y="266" width="160" height="88" />
            <rect x="740" y="436" width="160" height="88" />
            <rect x="980" y="180" width="160" height="260" />
            <rect x="1200" y="132" width="132" height="128" />
            <rect x="1200" y="360" width="132" height="128" />
          </g>
          <g stroke="#FFD333" strokeWidth="1.75">
            <path d="M640 310 H980" />
            <path d="M1140 310 H1170 V196 H1200" />
          </g>
          <g fill="#FFD333">
            <circle cx="820" cy="310" r="4" />
            <circle cx="980" cy="310" r="4" />
            <circle cx="1266" cy="196" r="4.5" />
          </g>
        </svg>
      );

    case "docvision":
      return (
        <svg
          viewBox="0 0 640 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
          className={className}
        >
          <rect width="640" height="400" fill="#000000" />
          {/* Background metric grid */}
          <g stroke="#1D1D1D" strokeWidth="1">
            <line x1="0" y1="100" x2="640" y2="100" />
            <line x1="0" y1="200" x2="640" y2="200" />
            <line x1="0" y1="300" x2="640" y2="300" />
            <line x1="160" y1="0" x2="160" y2="400" />
            <line x1="320" y1="0" x2="320" y2="400" />
            <line x1="480" y1="0" x2="480" y2="400" />
          </g>
          {/* Document frame & PyMuPDF / PaddleOCR layout bounding boxes */}
          <g stroke="#4D4D4D" strokeWidth="1.25">
            <rect x="64" y="48" width="248" height="304" />
            <rect x="88" y="72" width="200" height="36" />
            <rect x="88" y="128" width="92" height="72" />
            <rect x="196" y="128" width="92" height="72" />
            <rect x="88" y="220" width="200" height="52" />
            <rect x="88" y="290" width="136" height="40" />
          </g>
          {/* LangGraph orchestration nodes & FastAPI output */}
          <g stroke="#6E6E6E" strokeWidth="1.25">
            <rect x="372" y="64" width="132" height="56" />
            <rect x="372" y="172" width="132" height="56" />
            <rect x="372" y="280" width="192" height="60" />
            <path d="M438 120 V172" />
            <path d="M438 228 V280" />
            <path d="M312 164 H372" />
          </g>
          {/* Active extraction path (10% #FFD333) */}
          <g stroke="#FFD333" strokeWidth="1.75">
            <rect x="88" y="220" width="200" height="52" />
            <path d="M288 246 H342 V200 H372" />
            <path d="M438 228 V280" />
          </g>
          <g fill="#FFD333">
            <circle cx="288" cy="246" r="4" />
            <circle cx="372" cy="200" r="4" />
            <circle cx="438" cy="280" r="4.5" />
          </g>
        </svg>
      );

    case "oct-classification":
      return (
        <svg
          viewBox="0 0 640 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
          className={className}
        >
          <rect width="640" height="400" fill="#000000" />
          <g stroke="#1D1D1D" strokeWidth="1">
            <line x1="0" y1="100" x2="640" y2="100" />
            <line x1="0" y1="200" x2="640" y2="200" />
            <line x1="0" y1="300" x2="640" y2="300" />
            <line x1="160" y1="0" x2="160" y2="400" />
            <line x1="320" y1="0" x2="320" y2="400" />
            <line x1="480" y1="0" x2="480" y2="400" />
          </g>
          {/* Retinal OCT cross-section contour layers */}
          <g stroke="#5E5E5E" strokeWidth="1.25">
            <path d="M48 112 C150 112, 220 162, 320 162 C420 162, 490 112, 592 112" />
            <path d="M48 144 C155 144, 220 190, 320 190 C420 190, 485 144, 592 144" />
            <path d="M48 214 C160 214, 230 230, 320 230 C410 230, 480 214, 592 214" />
          </g>
          {/* EfficientNet-B0 & PySpark feature pyramid */}
          <g stroke="#444444" strokeWidth="1.25">
            <rect x="64" y="272" width="100" height="76" />
            <rect x="204" y="282" width="88" height="56" />
            <rect x="332" y="292" width="76" height="36" />
            <rect x="448" y="278" width="128" height="64" />
            <line x1="164" y1="310" x2="204" y2="310" />
            <line x1="292" y1="310" x2="332" y2="310" />
            <line x1="408" y1="310" x2="448" y2="310" />
          </g>
          {/* Active foveal pathology trace & inference node (10% #FFD333) */}
          <g stroke="#FFD333" strokeWidth="1.75">
            <path d="M48 178 C158 178, 222 210, 320 210 C418 210, 482 178, 592 178" />
            <line x1="320" y1="56" x2="320" y2="292" strokeDasharray="3 4" />
            <rect x="448" y="278" width="128" height="64" />
          </g>
          <g fill="#FFD333">
            <circle cx="320" cy="210" r="4.5" />
            <circle cx="512" cy="310" r="4.5" />
          </g>
        </svg>
      );

    case "seo-intelligence":
      return (
        <svg
          viewBox="0 0 640 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
          className={className}
        >
          <rect width="640" height="400" fill="#000000" />
          <g stroke="#1D1D1D" strokeWidth="1">
            <line x1="0" y1="100" x2="640" y2="100" />
            <line x1="0" y1="200" x2="640" y2="200" />
            <line x1="0" y1="300" x2="640" y2="300" />
            <line x1="160" y1="0" x2="160" y2="400" />
            <line x1="320" y1="0" x2="320" y2="400" />
            <line x1="480" y1="0" x2="480" y2="400" />
          </g>
          {/* Celery + Redis worker lanes */}
          <g stroke="#4D4D4D" strokeWidth="1.25">
            <rect x="52" y="64" width="136" height="44" />
            <rect x="52" y="136" width="136" height="44" />
            <rect x="52" y="208" width="136" height="44" />
            <rect x="52" y="280" width="136" height="44" />
            <line x1="188" y1="86" x2="268" y2="196" />
            <line x1="188" y1="158" x2="268" y2="196" />
            <line x1="188" y1="230" x2="268" y2="196" />
            <line x1="188" y1="302" x2="268" y2="196" />
          </g>
          {/* FAISS semantic vector topology */}
          <g stroke="#5E5E5E" strokeWidth="1.25">
            <circle cx="436" cy="200" r="128" />
            <circle cx="436" cy="200" r="76" />
            <line x1="346" y1="110" x2="526" y2="290" />
            <line x1="526" y1="110" x2="346" y2="290" />
            <circle cx="388" cy="144" r="6" fill="#000000" />
            <circle cx="500" cy="154" r="6" fill="#000000" />
            <circle cx="382" cy="256" r="6" fill="#000000" />
            <circle cx="492" cy="264" r="6" fill="#000000" />
          </g>
          {/* Active FAISS k-NN retrieval vector (10% #FFD333) */}
          <g stroke="#FFD333" strokeWidth="1.75">
            <line x1="188" y1="158" x2="268" y2="196" />
            <line x1="268" y1="196" x2="436" y2="200" />
            <line x1="436" y1="200" x2="500" y2="154" />
            <circle cx="500" cy="154" r="10" />
          </g>
          <g fill="#FFD333">
            <circle cx="268" cy="196" r="4" />
            <circle cx="436" cy="200" r="4.5" />
            <circle cx="500" cy="154" r="4" />
          </g>
        </svg>
      );

    case "multimodal-podcast":
      return (
        <svg
          viewBox="0 0 640 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
          className={className}
        >
          <rect width="640" height="400" fill="#000000" />
          <g stroke="#1D1D1D" strokeWidth="1">
            <line x1="0" y1="100" x2="640" y2="100" />
            <line x1="0" y1="200" x2="640" y2="200" />
            <line x1="0" y1="300" x2="640" y2="300" />
            <line x1="160" y1="0" x2="160" y2="400" />
            <line x1="320" y1="0" x2="320" y2="400" />
            <line x1="480" y1="0" x2="480" y2="400" />
          </g>
          {/* RealVisXL Diffusion latent frame + SadTalker mesh */}
          <g stroke="#4D4D4D" strokeWidth="1.25">
            <rect x="64" y="56" width="216" height="176" />
            <line x1="136" y1="56" x2="136" y2="232" />
            <line x1="208" y1="56" x2="208" y2="232" />
            <line x1="64" y1="144" x2="280" y2="144" />
          </g>
          <g stroke="#6E6E6E" strokeWidth="1.25">
            <polygon points="172,78 216,118 200,192 144,192 128,118" />
            <line x1="128" y1="118" x2="216" y2="118" />
            <line x1="172" y1="78" x2="172" y2="192" />
          </g>
          {/* Edge TTS acoustic waveform tracks */}
          <g stroke="#5A5A5A" strokeWidth="1.25">
            <rect x="320" y="56" width="260" height="176" />
            <path d="M338 144 H362 L374 106 L388 182 L402 122 L416 166 L428 144 H454 L468 96 L482 192 L496 112 L510 176 L524 144 H562" />
          </g>
          {/* Multimodal temporal sync rail */}
          <g stroke="#444444" strokeWidth="1.25">
            <rect x="64" y="276" width="516" height="64" />
            <line x1="172" y1="232" x2="172" y2="276" />
            <line x1="482" y1="232" x2="482" y2="276" />
          </g>
          {/* 10% #FFD333 lip-sync alignment cursor & active acoustic peak */}
          <g stroke="#FFD333" strokeWidth="1.75">
            <polygon points="154,158 190,158 182,172 162,172" />
            <path d="M468 96 L482 192 L496 112 L510 176" />
            <line x1="172" y1="308" x2="482" y2="308" />
            <line x1="482" y1="232" x2="482" y2="340" />
          </g>
          <g fill="#FFD333">
            <circle cx="172" cy="165" r="3.5" />
            <circle cx="172" cy="308" r="4" />
            <circle cx="482" cy="144" r="4" />
            <circle cx="482" cy="308" r="4.5" />
          </g>
        </svg>
      );
  }
}
