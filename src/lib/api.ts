const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

const TOKEN_KEY = "horshare_token";

export function getStoredToken() {
  if (typeof localStorage === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null) {
  if (typeof localStorage === "undefined") return;
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let message = "Erro inesperado ao comunicar com o servidor.";
    try {
      const errorBody = await response.json();
      if (errorBody?.message) {
        message = Array.isArray(errorBody.message)
          ? errorBody.message.join(" ")
          : errorBody.message;
      }
    } catch {
      // Mantém mensagem padrão
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    // No content
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

// Tipagens do backend
export type ApiUser = {
  id: string;
  nome: string;
  sobrenome: string;
  cpf: string;
  dataNascimento: string;
  email: string;
  criadoEm: string;
};

export type ApiUserSummary = Pick<ApiUser, "id" | "nome" | "sobrenome" | "email">;

export type ApiHaras = {
  id: string;
  nome: string;
  cidade: string;
  estado: string;
  cep: string;
  proprietario: ApiUserSummary;
};

export type ApiHorse = {
  id: string;
  nome: string;
  microchip: string;
  sexo: "M" | "F";
  dataNascimento: string;
  harasNascimento?: ApiHaras;
  harasAtual?: ApiHaras;
  criador?: ApiUserSummary;
  proprietarioAtual?: ApiUserSummary;
  pai?: { id: string; nome: string; microchip: string | null; sexo?: string | null };
  mae?: { id: string; nome: string; microchip: string | null; sexo?: string | null };
  registroProvisorio?: string | null;
  registroDefinitivo?: string | null;
  nftTokenId?: string | null;
  nftContractAddress?: string | null;
  sharesContractAddress?: string | null;
  sharesTokenSymbol?: string | null;
  sharesTotalSupply?: number | null;
  nftBlockchainDbId?: number | null;
  nftMetadataUri?: string | null;
  nftTransactionHash?: string | null;
  sharesTransactionHash?: string | null;
  criadoEm?: string;
  atualizadoEm?: string;
  registros?: Array<{
    id: string;
    data: string;
    tipo: string;
    numeroRegistro: string;
    mensuracao?: {
      veterinarioResponsavel: string;
      pelagem?: string | null;
      particularidades?: string | null;
      marcasSinais?: string | null;
      alturaCernelha?: number | null;
      alturaDorso?: number | null;
      alturaGarupa?: number | null;
      alturaCostados?: number | null;
      perimetroCanela?: number | null;
      perimetroTorax?: number | null;
      comprimentoCabeca?: number | null;
      comprimentoPescoco?: number | null;
      comprimentoDorsoLombo?: number | null;
      comprimentoGarupa?: number | null;
      comprimentoEspadua?: number | null;
      comprimentoCorpo?: number | null;
      larguraCabeca?: number | null;
      larguraAncas?: number | null;
      larguraPeito?: number | null;
    } | null;
  }>;
};

// Users
export type CreateUserPayload = {
  nome: string;
  sobrenome: string;
  cpf: string;
  dataNascimento: string;
  email: string;
  senha: string;
};

export function createUser(payload: CreateUserPayload) {
  return request<ApiUser>("/users", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function listUsers() {
  return request<ApiUser[]>("/users");
}

// Auth
export function login(payload: { email: string; senha: string }) {
  return request<{ access_token: string; user: ApiUserSummary }>("/auth/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getProfile() {
  return request<ApiUserSummary>("/auth/profile");
}

// Haras
export type CreateHarasPayload = {
  nome: string;
  proprietarioId: string;
  cidade: string;
  estado: string;
  cep: string;
};

export function listHaras() {
  return request<ApiHaras[]>("/haras");
}

export function createHaras(payload: CreateHarasPayload) {
  return request<ApiHaras>("/haras", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// Horses
export type CreateHorsePayload = {
  nome: string;
  microchip: string;
  sexo: "M" | "F";
  dataNascimento: string;
  harasNascimentoId: string;
  harasAtualId: string;
  criadorId: string;
  proprietarioAtualId: string;
  paiId?: string;
  maeId?: string;
};

export function listHorses() {
  return request<ApiHorse[]>("/horses");
}

export function getHorse(id: string) {
  return request<ApiHorse>(`/horses/${id}`);
}

export function createHorse(payload: CreateHorsePayload) {
  return request<ApiHorse>("/horses", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

// Blockchain
export type MintNftPayload = {
  cavaloId: string;
  ownerAddress: string;
  metadataUri?: string;
};

export type CreateSharesPayload = {
  cavaloId: string;
  name: string;
  symbol: string;
  totalSupply: number;
  initialOwnerAddress: string;
};

export function mintHorseNft(payload: MintNftPayload) {
  return request<{
    tokenId: string;
    transactionHash: string;
    ownerAddress: string;
    metadataUri: string;
    contractAddress: string;
  }>("/blockchain/nft/mint", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function createHorseShares(payload: CreateSharesPayload) {
  return request<{
    contractAddress: string;
    name: string;
    symbol: string;
    totalSupply: number;
    transactionHash: string;
  }>("/blockchain/shares/create", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
