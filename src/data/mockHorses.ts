export interface Horse {
  id: string;
  name: string;
  registrationNumber: string;
  chipNumber: string;
  sex: "Macho" | "Fêmea";
  birthDate: string;
  breed: string;
  coat: string;
  ownerName: string;
  ownerDocument: string;
  breederName: string;
  farmName: string;
  city: string;
  state: string;
  heightWithers: number;
  bodyLength: number;
  thoracicPerimeter: number;
  fatherName: string;
  fatherRegistration?: string;
  motherName: string;
  motherRegistration?: string;
  marks: string;
  observations: string;
  dnaStatus?: string;
  photoUrl: string;
  status: "Em análise" | "Pronto para tokenizar" | "Tokenizado";
  tokenPercentage?: number;
  estimatedValue?: number;
  createdAt: string;
}

export const mockHorses: Horse[] = [
  {
    id: "1",
    name: "Bruna do Muiraquitã",
    registrationNumber: "CAM-2024-00145",
    chipNumber: "985123456789012",
    sex: "Fêmea",
    birthDate: "2019-03-15",
    breed: "Campolina",
    coat: "Lobuna",
    ownerName: "José Carlos Silva",
    ownerDocument: "123.456.789-00",
    breederName: "Haras Muiraquitã",
    farmName: "Sítio Muiraquitã",
    city: "Governador Valadares",
    state: "MG",
    heightWithers: 1.58,
    bodyLength: 1.65,
    thoracicPerimeter: 1.85,
    fatherName: "Imperador do Vale",
    fatherRegistration: "CAM-2015-00089",
    motherName: "Estrela da Manhã",
    motherRegistration: "CAM-2014-00234",
    marks: "Redemoinhos na testa e pescoço. Mancha branca no chanfro.",
    observations: "Excelente temperamento, indicada para apresentações.",
    dnaStatus: "Verificado",
    photoUrl: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=400&h=300&fit=crop",
    status: "Tokenizado",
    tokenPercentage: 40,
    estimatedValue: 85000,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    name: "Trovão da Serra",
    registrationNumber: "MAN-2023-00892",
    chipNumber: "985987654321098",
    sex: "Macho",
    birthDate: "2020-07-22",
    breed: "Mangalarga Marchador",
    coat: "Alazão",
    ownerName: "José Carlos Silva",
    ownerDocument: "123.456.789-00",
    breederName: "Fazenda Boa Vista",
    farmName: "Fazenda Santa Clara",
    city: "Itaúna",
    state: "MG",
    heightWithers: 1.52,
    bodyLength: 1.58,
    thoracicPerimeter: 1.78,
    fatherName: "Relâmpago Real",
    fatherRegistration: "MAN-2016-00456",
    motherName: "Princesa do Sul",
    motherRegistration: "MAN-2017-00123",
    marks: "Estrela na testa. Calçado posterior direito.",
    observations: "Marcha picada excepcional. Ganhador de provas regionais.",
    photoUrl: "https://images.unsplash.com/photo-1598974357801-cbca100e65d3?w=400&h=300&fit=crop",
    status: "Pronto para tokenizar",
    estimatedValue: 120000,
    createdAt: "2024-02-20",
  },
  {
    id: "3",
    name: "Imperatriz do Vale",
    registrationNumber: "CAM-2024-00298",
    chipNumber: "985456789012345",
    sex: "Fêmea",
    birthDate: "2021-11-08",
    breed: "Campolina",
    coat: "Tordilha",
    ownerName: "José Carlos Silva",
    ownerDocument: "123.456.789-00",
    breederName: "José Carlos Silva",
    farmName: "Sítio Muiraquitã",
    city: "Governador Valadares",
    state: "MG",
    heightWithers: 1.55,
    bodyLength: 1.60,
    thoracicPerimeter: 1.80,
    fatherName: "Imperador do Vale",
    fatherRegistration: "CAM-2015-00089",
    motherName: "Bruna do Muiraquitã",
    motherRegistration: "CAM-2024-00145",
    marks: "Pelagem uniforme, sem marcas distintivas.",
    observations: "Filha da Bruna, excelente linhagem.",
    photoUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    status: "Em análise",
    createdAt: "2024-03-10",
  },
];
