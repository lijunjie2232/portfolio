export type Language = 'ja' | 'en';

export interface LocalizedText {
  ja: string;
  en: string;
}

export interface LocalizedList {
  ja: string[];
  en: string[];
}

export type ProjectCategory = 'cv' | 'edge' | 'llm' | 'fullstack';

export interface ProjectItem {
  id: string;
  code: string;
  title: LocalizedText;
  period: string;
  affiliation: LocalizedText;
  role: LocalizedText;
  categories: ProjectCategory[];
  featured?: boolean;
  highlightMetric: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  responsibilities: LocalizedList;
  results: LocalizedList;
  techStack: string[];
  demoUrl?: string;
  demoLabel?: LocalizedText;
}

export interface ResearchItem {
  id: string;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  period: string;
  institution: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedList;
  techStack: string[];
  linkUrl?: string;
  linkLabel?: LocalizedText;
}

export interface TimelineItem {
  id: string;
  type: 'work' | 'education' | 'infra';
  period: string;
  title: LocalizedText;
  organization: LocalizedText;
  location: LocalizedText;
  description: LocalizedText;
  bullets: LocalizedList;
  tags: string[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  experience: LocalizedText;
  skills: string[];
  description: LocalizedText;
}

export interface CertificationItem {
  date: string;
  name: LocalizedText;
  issuer: string;
  category: 'cloud' | 'ai' | 'language';
}

export interface LanguageProficiency {
  language: LocalizedText;
  level: LocalizedText;
  detail: LocalizedText;
  percent: number;
}

export const PROFILE = {
  nameJa: '李 俊傑',
  nameFurigana: 'リ シュンケツ',
  nameEn: 'Junjie Li',
  role: {
    ja: 'AI エンジニア（IT・インフラ・DX 対応可）',
    en: 'AI Engineer (IT · Infrastructure · DX Capable)',
  },
  location: {
    ja: '東京都（現在：留学ビザ・内定後就労ビザ変更可）',
    en: 'Tokyo, Japan (Student Visa · Eligible for Work Visa)',
  },
  availability: {
    ja: 'AI エンジニア職 募集中（IT・インフラ・DX 対応可）',
    en: 'Open to AI Engineer Roles (+ IT · Infra · DX)',
  },
  email: 'li2533584225@gmail.com',
  github: 'https://github.com/lijunjie2232/',
  blog: 'https://blog.lijunjie.dpdns.org/',
  huggingface: 'https://huggingface.co/l2533584225/spaces',
  arxiv: 'https://arxiv.org/abs/2507.13359',
  heroHeadline: {
    ja: 'AI エンジニア｜モデル最適化・LLM 構築から\nIT・インフラ運用・DX 推進まで一貫対応',
    en: 'AI Engineer — From Model Optimization & LLM\nto Full-Stack IT, Cloud Infra & Business DX',
  },
  heroBio: {
    ja: '西北工業大学 情報工学研究科 修士修了の AI エンジニア。ドローン向け NVIDIA Jetson での TensorRT 最適化、7 万台規模監視カメラ網の人物再同定（ReID）、社内機密を保護する権限付き RAG＋LoRA 対話基盤など、研究から実装・最適化まで一貫して手掛けてきました。また AI エンジニア職に限らず、IT エンジニア・インフラエンジニア・DX 推進ポジションにも対応可能で、AI とプログラミングの開発経験を活かして業務への AI 導入でも貢献できます。',
    en: 'AI Engineer with an M.Eng. in Computer Technology (Northwestern Polytechnical University), based in Tokyo. Experienced end-to-end in Computer Vision, TensorRT edge optimization on NVIDIA Jetson drones, 70,000-camera ReID pipelines, and permission-aware LLM/RAG systems. Also open to IT (Software), Infrastructure, and DX roles—leveraging AI and programming expertise to drive practical AI adoption across business operations.',
  },
  aboutStrengths: [
    {
      title: {
        ja: 'AI・モデル軽量化・実機最適化',
        en: 'AI Systems & Edge Optimization',
      },
      desc: {
        ja: 'TensorRT INT8 量子化・ONNX・知識蒸留・LoRA により 3〜5 倍の推論高速化やパラメータ 1/10 削減を実現。NVIDIA Jetson ドローン実機展開や権限付き社内 RAG 構築の実績あり。',
        en: 'Achieved 3–5× inference speedups and 10× parameter reduction via TensorRT INT8, ONNX, distillation, and LoRA — deployed on NVIDIA Jetson drones and enterprise RBAC RAG platforms.',
      },
    },
    {
      title: {
        ja: 'IT・フルスタック開発・業務自動化',
        en: 'Full-Stack Software & Automation',
      },
      desc: {
        ja: 'Python / TypeScript / C++ を軸に、FastAPI・Flask・React・Vue.js・MySQL・Elasticsearch・Milvus を用いた Web システム設計・API 開発・スクレイピング自動化まで一貫して実装可能。',
        en: 'End-to-end delivery across Python, TypeScript, and C++ — building REST APIs (FastAPI/Flask), React/Vue apps, SQL/vector databases, and automated data pipelines.',
      },
    },
    {
      title: {
        ja: 'インフラ構築・クラウド・DevOps 運用',
        en: 'Infrastructure, Cloud & DevOps',
      },
      desc: {
        ja: '8 ラック・48 台 GPU クラスタの管理責任者として Linux / Docker / Kubernetes / Slurm・Prometheus + Grafana 監視基盤・GitLab CI/CD を構築運用。AWS SAA・MLA 保有。',
        en: 'Managed a 48-server (8-rack) Linux/Kubernetes/Slurm cluster with custom Prometheus + Grafana monitoring and GitLab CI/CD. AWS Solutions Architect & ML Engineer – Associate certified.',
      },
    },
    {
      title: {
        ja: 'AI 導入・DX 推進への実践的貢献',
        en: 'AI Adoption & Business DX Impact',
      },
      desc: {
        ja: 'AI とプログラミング双方の開発経験を活かし、IT・インフラ・DX の現場においても「業務課題を整理し、既存のシステムや運用へ AI・自動化を安全に組み込む」ことで価値を創出できます。',
        en: 'Leveraging both AI and software engineering experience to identify operational bottlenecks and safely integrate AI, RAG, and automation into existing business workflows and infrastructure.',
      },
    },
  ],
};

export const IMPACT_METRICS = [
  {
    value: '3.1–5×',
    label: { ja: '推論高速化 (TensorRT INT8 / 軽量化)', en: 'Inference Speedup (TensorRT INT8)' },
  },
  {
    value: '1/10',
    label: { ja: '顔認識パラメータ削減 (Rank-1 98%)', en: 'Face Model Params (98% Rank-1)' },
  },
  {
    value: '70,000+',
    label: { ja: '監視カメラ網 ReID システム規模', en: 'Camera Network ReID Scale' },
  },
  {
    value: '48 Nodes',
    label: { ja: 'GPU 学習クラスタ管理責任者', en: 'GPU Cluster Managed (8 Racks)' },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'drone-detection',
    code: 'PROJECT 04 · INTERNSHIP',
    title: {
      ja: 'ドローン実機適用向け 物体検出モデル開発・最適化',
      en: 'Real-Time Drone Object Detection & Jetson Edge Optimization',
    },
    period: '2023.09 – 2024.06',
    affiliation: {
      ja: '西安愛生技術集団有限公司 技術開発部（長期インターン）',
      en: "Xi'an ASN Technology Group Co., Ltd. (Long-Term AI Intern)",
    },
    role: {
      ja: 'カメラ校正・前処理、モデル改善、Jetson 実機最適化、DevOps 支援',
      en: 'Camera Calibration, Model Optimization, Jetson Deployment, DevOps',
    },
    categories: ['cv', 'edge'],
    featured: true,
    highlightMetric: {
      ja: '社内正式採用・ドローン機載 Jetson 実機動作実証',
      en: 'Officially Adopted · Deployed on Drone NVIDIA Jetson',
    },
    summary: {
      ja: 'ドローン空撮映像から地上目標物をリアルタイム・高精度に検出する AI アルゴリズムを開発。計算資源と消費電力に制約のある機載 NVIDIA Jetson 向けに、カメラ歪み補正から YOLO 改善、TensorRT 推論パイプライン最適化・実機展開まで一貫推進。',
      en: 'Developed real-time aerial target detection algorithms for UAV footage. Led end-to-end delivery from camera calibration and environment-adaptive preprocessing to YOLO improvements and TensorRT deployment on power-constrained NVIDIA Jetson boards.',
    },
    challenge: {
      ja: '機体の姿勢・高度変化による揺れやレンズ歪み、日照・俯角変動によるノイズへの耐性確保に加え、消費電力と計算資源が限られた機載エッジ環境での低遅延・高精度推論の両立。',
      en: 'Overcoming aerial motion blur, lens distortion, lighting/angle shifts, and strict compute/power constraints on onboard edge hardware without sacrificing detection accuracy.',
    },
    responsibilities: {
      ja: [
        '歪み補正・外部パラメータ算出を含むカメラキャリブレーションおよび環境適応型前処理フローを構築',
        'YOLO ベースの物体検出アルゴリズム改善、大規模空撮データでの学習・定量評価を実施',
        'NVIDIA Jetson 向けに TensorRT で推論パイプラインを軽量化・高速化し、複数バージョンをドローン実機へ搭載・検証',
        '定例会議での設計提案・定量可視化による合意形成および GitLab DevOps 運用を支援',
      ],
      en: [
        'Built camera calibration (distortion correction, extrinsic estimation) and environment-adaptive preprocessing pipelines',
        'Improved YOLO-based detection models and ran quantitative evaluations on large-scale aerial imagery',
        'Optimized inference pipelines with TensorRT for NVIDIA Jetson and validated multiple releases onboard drone hardware',
        'Presented architecture proposals with quantitative metrics and supported GitLab version control & DevOps workflows',
      ],
    },
    results: {
      ja: [
        '独自改善した物体検出モデルが社内で正式採用され、従来比で検出精度と動作安定性を向上',
        'TensorRT 最適化により Jetson 搭載ドローン実機上でのリアルタイム推論動作を実証',
        '定例会議で提案したモデル構築方針がチームの開発方針として採択',
      ],
      en: [
        'Custom improved detection model was officially adopted in production, improving accuracy and stability',
        'Verified real-time onboard inference across multiple versions on Jetson-equipped drones via TensorRT',
        'Proposed modeling strategy was adopted as the team engineering standard',
      ],
    },
    techStack: ['Python', 'PyTorch', 'OpenCV', 'YOLO', 'TensorRT', 'NVIDIA Jetson', 'Camera Calibration', 'Linux', 'GitLab'],
  },
  {
    id: 'reid-system',
    code: 'PROJECT 02 · TEAM LEAD',
    title: {
      ja: '大規模監視カメラ網における人物再同定（ReID）システム',
      en: 'Large-Scale Person Re-Identification (ReID) System (70k Cameras)',
    },
    period: '2023.01 – 2023.06',
    affiliation: {
      ja: '公的機関 産学連携プロジェクト',
      en: 'Public Sector Collaborative R&D Project',
    },
    role: {
      ja: 'モデル開発チームリーダー、要件調整、TensorRT INT8 量子化、GPU クラスタ運用',
      en: 'Model Dev Team Lead, TensorRT INT8 Quantization, GPU Cluster Ops',
    },
    categories: ['cv', 'edge'],
    featured: true,
    highlightMetric: {
      ja: 'INT8 3.1–3.7倍高速化 (mAP低下 <1pt) / 軽量化 5倍高速化',
      en: '3.1–3.7× INT8 Speedup (<1pt mAP drop) · 5× Lightweight Speedup',
    },
    summary: {
      ja: '約 70,000 台規模の監視カメラ網を対象とした人物再同定（ReID）システムにおいて、モデル開発チームリーダーとして参画。A100×8 基搭載 16 ノードクラスタ上で学習・軽量化・TensorRT INT8 量子化を主導。',
      en: 'Led the model development team for a person re-identification system targeting ~70,000 surveillance cameras. Spearheaded architecture lightweighting, TensorRT INT8 quantization, and distributed training on a 16-node × 8 A100 GPU cluster.',
    },
    challenge: {
      ja: '大規模並列ビデオストリーム環境でシステム負荷を抑えながらリアルタイム性と識別精度を両立すること、および提携先開発チームとの技術要件・工程管理。',
      en: 'Balancing real-time throughput and identification accuracy across massive parallel video streams while aligning technical specs with partner engineering teams.',
    },
    responsibilities: {
      ja: [
        'モデル開発チームリーダーとして工程管理・定例会議主催・データアノテーション等のタスク割当を統括',
        '提携先システム開発チームとの技術要件調整・連携を推進',
        'ReID モデルアーキテクチャの軽量化と TensorRT による INT8 量子化・評価・実装を担当',
        'A100 GPU 8基×16ノードの GPU クラスタ上で学習・推論環境を運用',
      ],
      en: [
        'Led model team sprint planning, stakeholder syncs, and dataset annotation workflows',
        'Aligned technical specifications and integration interfaces with external system developers',
        'Designed lightweight ReID architectures and implemented TensorRT INT8 quantization',
        'Operated distributed training and inference pipelines on a 16-node (8× A100 each) GPU cluster',
      ],
    },
    results: {
      ja: [
        'TensorRT INT8 量子化により mAP 低下を 1pt 未満に抑えつつ、FP32 比で推論速度を約 3.1〜3.7 倍に高速化',
        'モデルアーキテクチャ軽量化により精度低下 3pt 未満で推論速度を 5 倍に向上',
        'クライアント定義の本番運用性能要件をすべてクリア',
      ],
      en: [
        'Achieved 3.1–3.7× single-model speedup via TensorRT INT8 quantization with <1 pt mAP drop vs. FP32',
        'Achieved 5× speedup via architecture lightweighting while keeping accuracy drop under 3 pts',
        'Met all production SLA and throughput requirements defined by the client',
      ],
    },
    techStack: ['Python', 'PyTorch', 'OpenCV', 'TensorRT', 'INT8 Quantization', 'Docker', 'Kubernetes', 'Slurm', 'A100 Cluster'],
    demoUrl: 'https://l2533584225-reid-sys.hf.space/',
    demoLabel: { ja: '公開デモ (HF Spaces)', en: 'Live Demo (HF Spaces)' },
  },
  {
    id: 'llm-rag-forecast',
    code: 'PROJECT 05 · LLM & RAG',
    title: {
      ja: '権限付き RAG＋LoRA 対話基盤＆時系列予測連携システム',
      en: 'Enterprise Permission-Aware LLM/RAG & Time-Series Platform',
    },
    period: '2024.07 – 2024.12',
    affiliation: {
      ja: '公的機関 産学連携開発',
      en: 'Public Sector Industry-Academia Collaboration',
    },
    role: {
      ja: 'LLM アプリ開発、LoRA 微調整、RAG 構築、権限アクセス制御、CI/CD 推進',
      en: 'LLM App Dev, LoRA Fine-Tuning, RAG, RBAC Access Control, CI/CD',
    },
    categories: ['llm', 'fullstack'],
    featured: true,
    highlightMetric: {
      ja: 'RAG Recall@5 ≈ 0.80 / MRR ≈ 0.85 · 権限別アクセス制御',
      en: 'RAG Recall@5 ≈ 0.80 · MRR ≈ 0.85 · Role-Based Filtering',
    },
    summary: {
      ja: '基幹業務システムへ LLM を導入し、自然言語対話から内部の時系列予測エンジンおよび役職・権限別の社内文書を安全に利用できる AI 基盤を設計・構築。',
      en: 'Architected a secure enterprise LLM platform integrating role-filtered RAG over internal documents/emails with an internal time-series forecasting engine, hosted on an on-premise datacenter.',
    },
    challenge: {
      ja: '社内機密文書を活用しつつ役職・権限に応じた厳格な情報漏洩防止を実現すること、および対話モデルと専門的な数値予測エンジンの統合アーキテクチャ確立。',
      en: 'Preventing data leakage across organizational roles during vector retrieval while seamlessly bridging natural-language dialogue with specialized numerical forecasting engines.',
    },
    responsibilities: {
      ja: [
        '社内文書・メール向け内部 RAG と顧客向け公開 RAG の 2 系統の情報検索基盤を実装',
        'Qwen2・Llama 3 をベースに LoRA による対話用・推論用モデルの目的別ファインチューニングを実施',
        'データソース単位の権限を Milvus に格納し、LangChain Middleware による検索時権限フィルタリングを実装',
        '社内データセンター上に推論環境・Milvus・対話 UI を構築し、GitLab CI/CD を整備',
      ],
      en: [
        'Built dual RAG pipelines for internal confidential documents/emails and external customer-facing knowledge',
        'Fine-tuned Qwen2 and Llama 3 with LoRA for dialogue and reasoning tasks',
        'Implemented document-level RBAC metadata in Milvus with LangChain Middleware query-time filtering',
        'Deployed on-premise inference stack, Vue.js interface, Prometheus/Grafana monitoring, and GitLab CI/CD',
      ],
    },
    results: {
      ja: [
        'RAG 検索評価にて Recall@5 約 0.80、MRR 約 0.85 を達成',
        '権限管理と検索時アクセス制御により機密情報を保護した安全な業務検索基盤を確立',
        '自然言語対話と時系列予測エンジンを統合し、検索・分析・予測を一元化',
      ],
      en: [
        'Achieved ~0.80 Recall@5 and ~0.85 MRR on RAG retrieval benchmarks',
        'Delivered secure enterprise search enforcing strict role-based data boundaries',
        'Unified natural-language Q&A with time-series forecasting in a single operational interface',
      ],
    },
    techStack: ['Python', 'PyTorch', 'LangChain', 'Qwen2', 'Llama 3', 'LoRA', 'RAG', 'Milvus', 'Vue.js', 'Kubernetes', 'Prometheus', 'Grafana', 'GitLab CI/CD'],
  },
  {
    id: 'face-access-control',
    code: 'PROJECT 03 · TEAM LEAD',
    title: {
      ja: '顔認証・入退室管理フルスタックシステム',
      en: 'Edge Face Recognition & Access Control System',
    },
    period: '2023.07 – 2023.09',
    affiliation: {
      ja: '西北工業大学',
      en: 'Northwestern Polytechnical University',
    },
    role: {
      ja: '4名チームリーダー、モデル知識蒸留・ONNX 最適化、フルスタック開発',
      en: 'Team Lead (4 members), Model Distillation/ONNX, Full-Stack Dev',
    },
    categories: ['cv', 'edge', 'fullstack'],
    featured: true,
    highlightMetric: {
      ja: 'パラメータ量 1/10 削減 · Rank-1 精度 98% 維持',
      en: '10× Fewer Parameters · 98% Rank-1 Accuracy Maintained',
    },
    summary: {
      ja: '知識蒸留による顔認識モデルの軽量化・ONNX エッジ最適化から、Milvus 高速ベクトル照合エンジン、FastAPI + TypeScript/Vue.js 管理画面まで一貫構築。公開デモとして稼働中。',
      en: 'Built an end-to-end face recognition access control system — from knowledge-distilled lightweight ONNX models to Milvus vector search and a FastAPI + TypeScript/Vue.js management web app.',
    },
    challenge: {
      ja: '計算資源の限られたエッジ環境で軽量化に伴う精度劣化を抑えながら低遅延照合を実現し、認証ログを管理 UI へ即時連携する堅牢なシステム設計。',
      en: 'Compressing face recognition models for constrained edge devices without losing identification accuracy while logging real-time access events to a web dashboard.',
    },
    responsibilities: {
      ja: [
        '4 名チームのリーダーとしてタスク定義および進捗管理を統括',
        'アーキテクチャ見直しと知識蒸留により顔認識モデルを大幅に軽量化',
        'ONNX 形式への変換・エッジデバイス向け推論最適化を実施',
        'Milvus 高速照合エンジンと FastAPI / Vue.js による入退室履歴・ユーザー管理 Web システムを構築',
      ],
      en: [
        'Led a 4-engineer team covering architecture design, task breakdown, and delivery',
        'Compressed face recognition models via architecture redesign and knowledge distillation',
        'Exported models to ONNX and optimized inference latency for edge and web environments',
        'Built Milvus similarity search backend (FastAPI) and TypeScript/Vue.js admin console',
      ],
    },
    results: {
      ja: [
        'モデルパラメータ数を従来比 1/10 に削減しつつ、Rank-1 精度 98% を維持',
        '顔認証・データ同期・ログ管理を統合した一貫システムとして公開デモを稼働',
      ],
      en: [
        'Reduced model parameters to 1/10th of baseline while preserving 98% Rank-1 accuracy',
        'Shipped a complete, publicly accessible live demo integrating recognition, sync, and audit logs',
      ],
    },
    techStack: ['Python', 'PyTorch', 'ONNX', 'FastAPI', 'TypeScript', 'Vue.js', 'Milvus', 'Docker', 'Linux'],
    demoUrl: 'https://l2533584225-faceapi-demo.hf.space/',
    demoLabel: { ja: '公開デモ (HF Spaces)', en: 'Live Demo (HF Spaces)' },
  },
  {
    id: 'japan-legal-ai',
    code: 'PERSONAL PROJECT · LIVE DEMO',
    title: {
      ja: '日本法務支援 AI ツール（法務特化 RAG＋MCP）',
      en: 'Japan Legal Assistant AI (Legal RAG + Elasticsearch + MCP)',
    },
    period: '2024 – Present',
    affiliation: {
      ja: '個人開発',
      en: 'Personal Project',
    },
    role: {
      ja: '企画・設計・スクレイピング・RAG 構築・フロントエンド開発（フルスタック）',
      en: 'Solo Full-Stack & AI Engineer',
    },
    categories: ['llm', 'fullstack'],
    featured: true,
    highlightMetric: {
      ja: '最新法令自動収集 · 法務特化 RAG＋MCP 公開サービス',
      en: 'Automated Law Scraping · Legal RAG + MCP Live App',
    },
    summary: {
      ja: '日本の法律・法務情報の照会および根拠付き回答生成を自動化する Web サービス。最新法令の自動収集スクレイピングから、Elasticsearch + LangChain + MCP による高精度な法務特化 RAG パイプラインを個人開発・公開。',
      en: 'A live AI web application automating Japanese legal research and grounded answer generation, combining automated statute scraping with an Elasticsearch + LangChain + MCP legal RAG pipeline.',
    },
    challenge: {
      ja: '法改正を含む最新法令の正確な収集と、ハルシネーションを抑えつつ該当条文を明確に参照する根拠提示パイプラインの構築。',
      en: 'Keeping Japanese statutory data up to date while ensuring grounded, verifiable legal citations with minimal hallucination.',
    },
    responsibilities: {
      ja: [
        'Web スクレイピングによる日本法令データの自動収集・インデックス化パイプラインを構築',
        'Elasticsearch と LangChain・MCP を組み合わせた法務特化 RAG 検索・回答生成を実装',
        'TypeScript / React による直感的な対話・参照 UI を設計・実装し Docker で公開運用',
      ],
      en: [
        'Built automated web scraping and indexing pipelines for up-to-date Japanese legal texts',
        'Implemented a domain-specific legal RAG pipeline using LangChain, Elasticsearch, and MCP',
        'Designed and deployed the TypeScript / React frontend and containerized backend services',
      ],
    },
    results: {
      ja: [
        '最新法令に基づく高精度な根拠参照・回答生成を実現し、Web デモとして一般公開',
      ],
      en: [
        'Launched as a public live web service delivering citation-grounded Japanese legal Q&A',
      ],
    },
    techStack: ['TypeScript', 'React', 'LangChain', 'Elasticsearch', 'MCP', 'Web Scraping', 'Docker', 'Linux'],
    demoUrl: 'https://las-demo.lijunjie.dpdns.org/',
    demoLabel: { ja: '公開アプリを見る', en: 'Open Live App' },
  },
  {
    id: 'aerial-parts-detection',
    code: 'PROJECT 01 · COMPUTER VISION',
    title: {
      ja: '飛翔体の物体検出・微細部品識別モデルの研究開発',
      en: 'Aerial Vehicle Detection & Fine-Grained Part Segmentation',
    },
    period: '2022.09 – 2022.12',
    affiliation: {
      ja: '公的機関 開発研究プロジェクト',
      en: 'Public Sector R&D Project',
    },
    role: {
      ja: '合成データ構築、モデル設計・学習、ドメイン適応、定量評価',
      en: 'Synthetic Dataset Pipeline, Model Design, Domain Adaptation',
    },
    categories: ['cv'],
    highlightMetric: {
      ja: '3D CG 合成データ適応・全要求性能指標をクリア',
      en: '3D CG Domain Adaptation · Passed All Accuracy Targets',
    },
    summary: {
      ja: '衛星・航空画像等の高精細データから飛翔体の検出と微細部品の識別を同時に行う認識モデルを開発。実撮影データ不足に対し 3ds Max 合成データ生成パイプラインと連携し、YOLOv5 / Mask R-CNN で高精度化を達成。',
      en: 'Developed high-precision object detection and fine-grained part segmentation models for high-resolution satellite and aerial imagery, bridging real-data scarcity with 3ds Max synthetic rendering and domain adaptation.',
    },
    challenge: {
      ja: '微小部品の過密配置による未検出・誤認識の解消と、3D CG 合成画像と実撮影画像間のドメインギャップによる汎化性能低下の抑制。',
      en: 'Resolving missed detections on densely packed small components and minimizing the sim-to-real domain gap between 3D CG renders and real imagery.',
    },
    responsibilities: {
      ja: [
        '3ds Max レンダリングデータによる学習データセット構築およびドメイン適応向けデータ拡張を導入',
        'YOLOv5 / Mask R-CNN ベースの検出・セグメンテーションモデルを設計・実装',
        '誤差解析・ハイパーパラメータ調整を反復し、GitLab でのコードレビューと技術助言を実施',
      ],
      en: [
        'Constructed training datasets from 3ds Max 3D renders with domain-adaptation augmentations',
        'Designed and trained YOLOv5 and Mask R-CNN detection & segmentation pipelines',
        'Performed iterative error analysis, hyperparameter tuning, and GitLab code reviews',
      ],
    },
    results: {
      ja: [
        '合成データと実画像のドメインギャップを軽減し、微小部品識別精度の定量改善を確認',
        'プロジェクトで要求されたすべての性能指標をクリア',
      ],
      en: [
        'Significantly reduced sim-to-real domain gap and improved fine-grained part detection metrics',
        'Cleared all client-specified quantitative evaluation benchmarks',
      ],
    },
    techStack: ['Python', 'PyTorch', 'OpenCV', 'YOLOv5', 'Mask R-CNN', 'UNet', '3ds Max', 'Linux', 'GitLab'],
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'arxiv-uav-ovod',
    badge: { ja: '学術論文 · arXiv:2507.13359 (第2著者)', en: 'Academic Paper · arXiv:2507.13359 (2nd Author)' },
    title: {
      ja: 'Open-Vocabulary Object Detection in UAV Imagery: A Review and Future Perspectives',
      en: 'Open-Vocabulary Object Detection in UAV Imagery: A Review and Future Perspectives',
    },
    subtitle: {
      ja: 'UAV 画像における開語彙物体検出（OVOD）の包括的レビュー（全 27 ページ・cs.CV）',
      en: 'Comprehensive 27-page survey on Open-Vocabulary Object Detection in UAV imagery (cs.CV)',
    },
    period: '2024.10 – 2025.07',
    institution: {
      ja: '西北工業大学',
      en: 'Northwestern Polytechnical University',
    },
    summary: {
      ja: 'CLIP 等の視覚・言語モデル（VLM）を用いて未学習クラスを自然言語で検出する OVOD の原理を、上空微小物体や高度・俯角変動といった UAV 特有の課題と対応づけて体系化。第 2 著者として比較実験の実装・実行・定量検証および手法・結果分析パートの執筆を主導。',
      en: 'Systematized Open-Vocabulary Object Detection (OVOD) for UAV aerial imagery — addressing tiny objects, scale/viewpoint shifts, and ground-to-air VLM domain gaps. Served as 2nd author leading benchmark model implementation, experimental verification, and methodology/analysis writing.',
    },
    highlights: {
      ja: [
        'Pseudo-Labeling / CLIP-driven Integration による OVOD 手法の体系的分類とベンチマーク整理',
        '比較実験のコード実装・定量評価および論文執筆・推敲を主導し arXiv 公開',
      ],
      en: [
        'Established taxonomy of Pseudo-Labeling & CLIP-driven OVOD methods and UAV benchmarks',
        'Led comparative experiment coding, quantitative evaluation, and manuscript authoring on arXiv',
      ],
    },
    techStack: ['Python', 'PyTorch', 'CLIP', 'VLM', 'OVOD', 'DIOR', 'LaTeX'],
    linkUrl: 'https://arxiv.org/abs/2507.13359',
    linkLabel: { ja: 'arXiv で論文を読む', en: 'Read on arXiv' },
  },
  {
    id: 'masters-thesis',
    badge: { ja: '修士論文研究', en: "Master's Thesis" },
    title: {
      ja: '開語彙物体検出（OVOD）における継続学習と軽量化手法の研究',
      en: 'Continual Learning & Parameter-Efficient Open-Vocabulary Object Detection',
    },
    subtitle: {
      ja: '動的パラメータ拡張・収縮による破滅的忘却の抑制と実運用向け効率化',
      en: 'Mitigating catastrophic forgetting via elastic parameter expansion & replay distillation',
    },
    period: '2023.09 – 2025.03',
    institution: {
      ja: '西北工業大学 情報工学研究科',
      en: 'Northwestern Polytechnical University (M.Eng.)',
    },
    summary: {
      ja: '開放環境における未知クラスへの汎化性能と、追加学習時の破滅的忘却（Catastrophic Forgetting）の抑制を両立する物体検出手法を研究。VLM クロスモーダルアライメント、LoRA、知識蒸留を統合し、新タスク追加時に旧パラメータを凍結拡張しつつアイドル時にリプレイ蒸留で収縮できる動的モデルを提案。',
      en: 'Researched continual open-vocabulary detection balancing unseen-class generalization with catastrophic forgetting suppression. Integrated VLM alignment, LoRA, and replay distillation into an elastic architecture that expands on new tasks and compresses during off-peak hours.',
    },
    highlights: {
      ja: [
        '全量再学習方式と比較して mAP 低下を 2〜5 ポイント程度に抑制しつつ高い継続適応力を実現',
        'LoRA と知識蒸留の組み合わせにより大規模モデルの再学習コストと推論負荷を最適化',
      ],
      en: [
        'Limited mAP drop to 2–5 pts vs. full retraining while supporting rapid continual task expansion',
        'Combined LoRA fine-tuning with replay distillation for practical production deployment',
      ],
    },
    techStack: ['Python', 'PyTorch', 'OVOD', 'Continual Learning', 'CLIP / VLM', 'LoRA', 'Knowledge Distillation'],
  },
  {
    id: 'bachelors-thesis',
    badge: { ja: '学部卒業研究', en: "Bachelor's Thesis" },
    title: {
      ja: '深層学習（NCF）ベースの映画推薦システム設計・開発',
      en: 'Deep Learning Movie Recommendation System (NCF + Flask)',
    },
    subtitle: {
      ja: '600万件インタラクション学習・HR@10 約 92%・FP16 ＆遅延ロード最適化',
      en: '6M interactions · ~92% HR@10 · FP16 & Lazy-Loading Web Deployment',
    },
    period: '2021.09 – 2022.06',
    institution: {
      ja: '太原理工大学 理工学部 情報学科',
      en: 'Taiyuan University of Technology (B.Eng.)',
    },
    summary: {
      ja: 'PyTorch Lightning で Neural Collaborative Filtering（NCF）モデルを構築し、Flask＋MySQL の Web システムへ統合。データ型最適化で前処理メモリを 43.7% 削減し、FP16 推論と遅延ロードにより高速・省メモリな実用システムを完成。',
      en: 'Implemented a Neural Collaborative Filtering (NCF) model in PyTorch Lightning trained on ~41k users / ~6M interactions and integrated it into a Flask + MySQL web app with FP16 inference and lazy model loading.',
    },
    highlights: {
      ja: [
        '約 4.1 万ユーザー・600 万件データで Hit Ratio@10 約 92% を達成、前処理メモリ使用量を 43.7% 削減',
        'FP16 推論最適化と初回リクエスト時の遅延ロード構成により起動遅延とメモリ消費を低減',
      ],
      en: [
        'Achieved ~92% Hit Ratio@10 on 6M interactions while cutting preprocessing RAM usage by 43.7%',
        'Applied FP16 inference and lazy loading to minimize server startup overhead and latency',
      ],
    },
    techStack: ['Python', 'PyTorch', 'PyTorch Lightning', 'Flask', 'MySQL', 'FP16', 'Bootstrap'],
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'waseda-edu',
    type: 'education',
    period: '2025.04 – 2027.03 (見込み / Expected)',
    title: {
      ja: '早稲田 EDU 日本語学校 王子校',
      en: 'Waseda EDU Japanese Language School (Oji Campus)',
    },
    organization: {
      ja: '日本語・日本就職準備（JLPT N1 合格済）',
      en: 'Japanese Language & Career Preparation (JLPT N1 Certified)',
    },
    location: { ja: '東京都', en: 'Tokyo, Japan' },
    description: {
      ja: '日本国内での AI エンジニア就職に向けて実践的なビジネス日本語を習得。在学中に JLPT N1、TOEIC 740、G 検定、AWS SAA / MLA を取得。',
      en: 'Advancing business Japanese communication in Tokyo while earning JLPT N1, TOEIC 740, G-Kentei, and dual AWS Associate certifications (SAA & MLA).',
    },
    bullets: {
      ja: [
        '2025年12月 日本語能力試験（JLPT）N1 合格',
        '2026年12月 AWS Certified Solutions Architect & Machine Learning Engineer - Associate 合格',
        '内定後「技術・人文知識・国際業務」在留資格への変更手続き予定',
      ],
      en: [
        'Passed JLPT N1 (Dec 2025) and TOEIC L&R 740 (Nov 2025)',
        'Earned AWS SAA & AWS Machine Learning Engineer - Associate (Dec 2026)',
        'Eligible to transition from Student Visa to Engineer/Specialist Work Visa upon offer',
      ],
    },
    tags: ['Tokyo', 'JLPT N1', 'AWS Certified'],
  },
  {
    id: 'asn-intern',
    type: 'work',
    period: '2023.09 – 2024.06',
    title: {
      ja: 'AI アルゴリズム開発インターン（長期・10ヶ月）',
      en: 'AI / Computer Vision Engineer Intern (10 Months)',
    },
    organization: {
      ja: "西安愛生技術集団有限公司 技術開発部 (Xi'an ASN Technology Group)",
      en: "Xi'an ASN Technology Group Co., Ltd. · R&D Dept. (800 employees)",
    },
    location: { ja: '中国・西安市', en: "Xi'an, China" },
    description: {
      ja: 'ドローン・低空防衛装備の研究開発企業にて、空撮映像からのリアルタイム地上目標物検出アルゴリズムの開発・TensorRT 最適化・NVIDIA Jetson 実機展開を担当。',
      en: 'Developed real-time aerial object detection models and TensorRT edge inference pipelines for UAV hardware at a leading drone R&D enterprise.',
    },
    bullets: {
      ja: [
        '独自改善した物体検出モデルが社内正式採用され、検出精度と環境変動耐性を向上',
        'NVIDIA Jetson 向け TensorRT 軽量化・高速化を実施しドローン実機上での動作を実証',
        '定例会議での技術方針提案および GitLab DevOps 運用支援に貢献',
      ],
      en: [
        'Improved YOLO detection model was officially adopted into production',
        'Optimized TensorRT pipelines and validated real-time onboard inference on Jetson drones',
        'Contributed architecture proposals and GitLab DevOps workflows',
      ],
    },
    tags: ['PyTorch', 'YOLO', 'TensorRT', 'NVIDIA Jetson', 'OpenCV', 'GitLab'],
  },
  {
    id: 'npu-cluster',
    type: 'infra',
    period: '2023.03 – 2025.03',
    title: {
      ja: 'ディープラーニング GPU クラスタ管理責任者',
      en: 'Deep Learning GPU Cluster Lead Administrator',
    },
    organization: {
      ja: '西北工業大学 研究室インフラ管理（8ラック・計 48 台）',
      en: 'Northwestern Polytechnical University Lab Infrastructure (8 Racks · 48 Servers)',
    },
    location: { ja: '中国・西安市', en: "Xi'an, China" },
    description: {
      ja: '修士 1 年後半より研究室内の大規模 GPU 学習クラスタの管理責任者を担当。HPC・Kubernetes 環境の構築から障害対応、監視基盤の独自構築まで主導。',
      en: 'Led operations and architecture for the lab’s 48-server deep learning compute cluster, managing container orchestration, hardware maintenance, and observability.',
    },
    bullets: {
      ja: [
        'HPC / Slurm・Docker / Kubernetes によるコンテナ学習基盤の構築・運用',
        'Prometheus + Grafana によるクラスタ稼働・GPU リソース監視システムを独自構築',
        '障害対応・サーバー部品交換および研究室メンバーへの技術支援・操作指導を実施',
      ],
      en: [
        'Built and operated HPC / Slurm, Docker, and Kubernetes training environments',
        'Independently designed and deployed Prometheus + Grafana cluster monitoring',
        'Handled incident response, hardware servicing, and technical onboarding for lab researchers',
      ],
    },
    tags: ['Kubernetes', 'Docker', 'Slurm', 'Prometheus', 'Grafana', 'Linux'],
  },
  {
    id: 'npu-master',
    type: 'education',
    period: '2022.09 – 2025.03',
    title: {
      ja: '西北工業大学 情報工学研究科 修士課程 修了',
      en: 'M.Eng. in Computer Technology · Northwestern Polytechnical University',
    },
    organization: {
      ja: 'コンピュータ技術専攻（Computer Vision / OVOD / LLM）',
      en: 'School of Computer Science · CV, Open-Vocabulary Detection & LLM',
    },
    location: { ja: '中国・陝西省', en: 'Shaanxi, China' },
    description: {
      ja: '開語彙物体検出（OVOD）・視覚言語モデル（VLM）・継続学習・LoRA 軽量化を研究。産学連携プロジェクト 5 件を主導・参画し、arXiv 共著論文を発表。',
      en: 'Researched Open-Vocabulary Object Detection, VLM alignment, continual learning, and LoRA compression. Led and delivered 5 industry-academia AI projects and co-authored an arXiv survey paper.',
    },
    bullets: {
      ja: [
        'arXiv:2507.13359 第 2 著者（UAV 画像における開語彙物体検出レビュー）',
        '公的機関向け ReID システム・LLM/RAG 基盤・飛翔体認識などの産学連携開発を完遂',
      ],
      en: [
        '2nd Author on arXiv:2507.13359 (UAV Open-Vocabulary Object Detection Review)',
        'Delivered 5 production-oriented CV, Edge AI, and LLM/RAG systems',
      ],
    },
    tags: ['M.Eng.', 'OVOD', 'VLM', 'Continual Learning', 'arXiv'],
  },
  {
    id: 'tyut-bachelor',
    type: 'education',
    period: '2018.09 – 2022.06',
    title: {
      ja: '太原理工大学 理工学部 情報学科 卒業',
      en: 'B.Eng. in Computer Science · Taiyuan University of Technology',
    },
    organization: {
      ja: 'コンピュータサイエンス専攻',
      en: 'Department of Information · Computer Science',
    },
    location: { ja: '中国・山西省', en: 'Shanxi, China' },
    description: {
      ja: '情報工学の基礎からビッグデータ・機械学習を修得。学生処 Web サイト戦略発展センター ネットワーク安全部 部長を務め、2021 年 MCM/ICM（米国数理モデルコンテスト）で Successful Participant 認定。',
      en: 'Studied computer science fundamentals, big data, and machine learning. Head of Network Security at the University Web Strategy Center; recognized as Successful Participant in 2021 MCM/ICM.',
    },
    bullets: {
      ja: [
        '卒業研究：NCF 深層学習映画推薦システム（HR@10 約 92%、Flask＋MySQL＋FP16）',
        '2021 年 MCM/ICM（米国数理モデルコンテスト）課題 C 論文執筆・Successful Participant 認定',
      ],
      en: [
        'Thesis: Deep Learning Movie Recommendation System (~92% HR@10, PyTorch Lightning + Flask)',
        '2021 MCM/ICM Mathematical Contest in Modeling — Successful Participant (Problem C)',
      ],
    },
    tags: ['B.Eng.', 'Computer Science', 'MCM/ICM 2021'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: { ja: 'プログラミング言語', en: 'Programming Languages' },
    experience: { ja: '実務・研究 4〜5年以上', en: '4–5+ Years' },
    skills: ['Python (5+ yrs)', 'C++ / CUDA C++ (4+ yrs)', 'TypeScript (3+ yrs)', 'Rust (1 yr)', 'Shell / Bash'],
    description: {
      ja: 'AI アルゴリズム実装・API 開発から、CUDA カスタムカーネルによる低レイヤー推論最適化、型安全なフロントエンド実装まで対応。',
      en: 'From Python AI systems and CUDA C++ custom operators to type-safe TypeScript UIs and Rust CLI tools.',
    },
  },
  {
    id: 'cv-edge',
    title: { ja: '機械学習・深層学習・推論最適化', en: 'Deep Learning & Edge Optimization' },
    experience: { ja: '4年以上', en: '4+ Years' },
    skills: ['PyTorch', 'TensorRT', 'ONNX', 'INT8 PTQ', 'Knowledge Distillation', 'OpenCV', 'YOLO / Mask R-CNN', 'scikit-learn', 'NVIDIA Jetson'],
    description: {
      ja: '物体検出・セグメンテーション・ReID・顔認識の設計学習から、量子化・知識蒸留による実機エッジ高速化まで一貫対応。',
      en: 'End-to-end training, pruning, distillation, and INT8/FP16 TensorRT/ONNX deployment on edge hardware.',
    },
  },
  {
    id: 'llm-nlp',
    title: { ja: 'LLM・NLP・エージェント開発', en: 'LLM, RAG & Agent Workflows' },
    experience: { ja: '1年以上（実践導入済）', en: 'Production RAG & LoRA' },
    skills: ['LangChain', 'LangGraph', 'RAG', 'LoRA Fine-Tuning', 'Qwen2 / Llama 3', 'MCP', 'CLIP / VLM', 'spaCy / MeCab'],
    description: {
      ja: '権限フィルタリング付き社内 RAG、LoRA による目的別微調整、MCP 連携エージェント型ワークフローの設計・実装。',
      en: 'RBAC-protected enterprise RAG, LoRA fine-tuning, vision-language alignment, and MCP-powered AI agents.',
    },
  },
  {
    id: 'web-fullstack',
    title: { ja: 'Web バックエンド・フロントエンド', en: 'Full-Stack Web Engineering' },
    experience: { ja: '2〜4年以上', en: '2–4+ Years' },
    skills: ['FastAPI', 'Flask', 'React', 'Material UI', 'Vue.js', 'Scrapy', 'asyncio / httpx', 'PySide6'],
    description: {
      ja: '非同期 REST API、AI 推論バックエンド、管理ダッシュボード・対話 UI、高速 Web スクレイピング基盤の実装。',
      en: 'Async inference APIs, modern React/Vue interfaces, and high-throughput data collection pipelines.',
    },
  },
  {
    id: 'data-db',
    title: { ja: 'データベース・検索・データ分析', en: 'Databases, Vector Search & Analytics' },
    experience: { ja: '3〜4年以上', en: '3–4+ Years' },
    skills: ['Milvus', 'Elasticsearch', 'MySQL / PostgreSQL', 'MongoDB', 'NumPy / SciPy', 'Pandas', 'Matplotlib / Seaborn'],
    description: {
      ja: 'Milvus ベクトル類似度検索、Elasticsearch 全文検索、RDB 設計・インデックス最適化、大規模データ前処理。',
      en: 'Vector similarity indexing with Milvus, full-text search with Elasticsearch, relational schema tuning, and large-scale analytics.',
    },
  },
  {
    id: 'infra-devops',
    title: { ja: 'インフラ・MLOps・クラウド', en: 'Infrastructure, MLOps & Cloud' },
    experience: { ja: '3〜5年以上', en: '3–5+ Years' },
    skills: ['Linux (5+ yrs)', 'Docker', 'Kubernetes', 'Slurm / HPC', 'Prometheus', 'Grafana', 'GitLab CI/CD', 'AWS (SAA / MLA)'],
    description: {
      ja: '48 台 GPU クラスタ構築・運用、コンテナオーケストレーション、監視基盤構築、CI/CD 自動化、AWS アーキテクチャ設計。',
      en: '48-node GPU cluster administration, Kubernetes/Slurm orchestration, Prometheus/Grafana observability, and AWS architecture.',
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    date: '2026.12',
    name: {
      ja: 'AWS Certified Solutions Architect – Associate',
      en: 'AWS Certified Solutions Architect – Associate',
    },
    issuer: 'Amazon Web Services',
    category: 'cloud',
  },
  {
    date: '2026.12',
    name: {
      ja: 'AWS Certified Machine Learning Engineer – Associate',
      en: 'AWS Certified Machine Learning Engineer – Associate',
    },
    issuer: 'Amazon Web Services',
    category: 'cloud',
  },
  {
    date: '2026.06',
    name: {
      ja: 'G 検定（Deep Learning for GENERAL 2026#4）合格',
      en: 'JDLA Deep Learning for GENERAL (G-Kentei 2026#4)',
    },
    issuer: 'JDLA (日本ディープラーニング協会)',
    category: 'ai',
  },
  {
    date: '2025.12',
    name: {
      ja: '日本語能力試験（JLPT）N1 合格',
      en: 'Japanese-Language Proficiency Test (JLPT) N1',
    },
    issuer: 'JEES / Japan Foundation',
    category: 'language',
  },
  {
    date: '2025.11',
    name: {
      ja: 'TOEIC Listening & Reading Test 740 点',
      en: 'TOEIC Listening & Reading Test — Score 740',
    },
    issuer: 'ETS / IIBC',
    category: 'language',
  },
];

export const LANGUAGES: LanguageProficiency[] = [
  {
    language: { ja: '中国語', en: 'Chinese' },
    level: { ja: 'ネイティブ（母語）', en: 'Native' },
    detail: {
      ja: '日常会話から専門技術の説明・文書作成・業務コミュニケーションまで円滑に対応。',
      en: 'Full native fluency across technical presentations, documentation, and business communication.',
    },
    percent: 100,
  },
  {
    language: { ja: '日本語', en: 'Japanese' },
    level: { ja: 'ビジネスレベル（JLPT N1 合格）', en: 'Business Proficient (JLPT N1)' },
    detail: {
      ja: '技術資料・専門文書の読解、日常会話および一般的な業務コミュニケーションに対応。東京在住。',
      en: 'Passed JLPT N1. Capable of reading technical specs and collaborating in Japanese engineering teams.',
    },
    percent: 88,
  },
  {
    language: { ja: '英語', en: 'English' },
    level: { ja: '技術読解・執筆（TOEIC L&R 740）', en: 'Technical & Academic (TOEIC 740)' },
    detail: {
      ja: 'AI・CV 分野の最新論文・API 仕様書の読解、英語学術論文（arXiv）および技術文書の執筆に対応。',
      en: 'Proficient in reading AI/CV papers and API docs, and authoring English academic manuscripts (arXiv).',
    },
    percent: 78,
  },
];

export const UI_LABELS = {
  nav: {
    about: { ja: '概要', en: 'About' },
    projects: { ja: 'プロジェクト', en: 'Projects' },
    research: { ja: '学術研究', en: 'Research' },
    experience: { ja: '経歴', en: 'Experience' },
    skills: { ja: 'スキル', en: 'Skills' },
    credentials: { ja: '資格・語学', en: 'Credentials' },
    contact: { ja: '連絡先', en: 'Contact' },
  },
  hero: {
    viewProjects: { ja: 'プロジェクト実績を見る', en: 'View Projects' },
    contactMe: { ja: 'お問い合わせ', en: 'Contact Me' },
    techBlog: { ja: '技術ブログ', en: 'Tech Blog' },
  },
  sections: {
    aboutEyebrow: { ja: 'PROFILE & STRENGTHS', en: 'PROFILE & STRENGTHS' },
    aboutTitle: { ja: 'エンジニアとしての強み', en: 'Core Engineering Strengths' },
    projectsEyebrow: { ja: 'FEATURED WORK & DEMOS', en: 'FEATURED WORK & DEMOS' },
    projectsTitle: { ja: '技術プロジェクト実績', en: 'Engineering Projects & Live Demos' },
    projectsNda: {
      ja: '※ 公的機関・企業との秘密保持契約（NDA）遵守のため一部詳細を抽象化していますが、記載の性能指標（推論速度・精度・圧縮率等）は客観的検証に基づく正式な評価実績です。',
      en: '* Some enterprise details are abstracted under NDA; all reported performance metrics (speedups, accuracy, compression ratios) reflect verified evaluation results.',
    },
    researchEyebrow: { ja: 'PUBLICATIONS & THESES', en: 'PUBLICATIONS & THESES' },
    researchTitle: { ja: '学術論文・学位研究', en: 'Academic Research & Publications' },
    experienceEyebrow: { ja: 'CAREER & EDUCATION', en: 'CAREER & EDUCATION' },
    experienceTitle: { ja: '職歴・インフラ運用・学歴', en: 'Experience, Infra Leadership & Education' },
    skillsEyebrow: { ja: 'TECHNICAL STACK', en: 'TECHNICAL STACK' },
    skillsTitle: { ja: '技術スキル', en: 'Technical Skills' },
    credentialsEyebrow: { ja: 'CERTIFICATIONS & LANGUAGES', en: 'CERTIFICATIONS & LANGUAGES' },
    credentialsTitle: { ja: '保有資格・語学力', en: 'Certifications & Languages' },
    contactEyebrow: { ja: 'GET IN TOUCH', en: 'GET IN TOUCH' },
    contactTitle: { ja: '採用・カジュアル面談のご連絡', en: "Let's Connect" },
    contactDesc: {
      ja: 'AI エンジニア職を中心に、IT エンジニア・インフラエンジニア・DX 推進ポジションでの採用やカジュアル面談について、ぜひお気軽にご連絡ください。AI とプログラミングの開発経験を活かし、システム開発・インフラ運用から業務への AI 導入まで幅広く貢献いたします。',
      en: 'Based in Tokyo and primarily seeking AI / ML Engineer roles, while also open to IT (Software), Infrastructure, and DX positions. Leveraging both AI and programming experience to contribute across development, infrastructure, and practical AI adoption.',
    },
  },
  filters: {
    all: { ja: 'すべて', en: 'All' },
    cv: { ja: 'Computer Vision', en: 'Computer Vision' },
    edge: { ja: 'Edge / 推論最適化', en: 'Edge & Optimization' },
    llm: { ja: 'LLM / RAG', en: 'LLM & RAG' },
    fullstack: { ja: 'フルスタック', en: 'Full-Stack' },
  },
  modal: {
    viewDetails: { ja: '詳細を見る', en: 'Details' },
    overview: { ja: 'プロジェクト概要', en: 'Overview' },
    challenge: { ja: '技術的課題', en: 'Technical Challenge' },
    responsibilities: { ja: '担当業務・実装内容', en: 'Key Contributions' },
    results: { ja: '成果・実績', en: 'Verified Results' },
    techStack: { ja: '使用技術', en: 'Tech Stack' },
    close: { ja: '閉じる', en: 'Close' },
  },
  contact: {
    sendEmail: { ja: 'メールを送る', en: 'Send Email' },
    copyEmail: { ja: 'メールアドレスをコピー', en: 'Copy Email' },
    copied: { ja: 'メールアドレスをコピーしました', en: 'Email copied to clipboard' },
  },
};
