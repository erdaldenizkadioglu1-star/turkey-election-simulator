// Türkiye'nin 81 İli ve Nüfus Verileri
const provinces = [
    { id: 'TR01', name: 'Adana', population: 1425851 },
    { id: 'TR02', name: 'Adıyaman', population: 325797 },
    { id: 'TR03', name: 'Afyonkarahisar', population: 487495 },
    { id: 'TR04', name: 'Ağrı', population: 219575 },
    { id: 'TR05', name: 'Amasya', population: 238918 },
    { id: 'TR06', name: 'Ankara', population: 3974000 },
    { id: 'TR07', name: 'Antalya', population: 1718557 },
    { id: 'TR08', name: 'Ardahan', population: 118006 },
    { id: 'TR09', name: 'Artvin', population: 794724 },
    { id: 'TR10', name: 'Aydın', population: 912072 },
    { id: 'TR11', name: 'Balıkesir', population: 155034 },
    { id: 'TR12', name: 'Bartın', population: 149706 },
    { id: 'TR13', name: 'Batman', population: 179416 },
    { id: 'TR14', name: 'Bayburt', population: 218092 },
    { id: 'TR15', name: 'Bekilli', population: 185052 },
    { id: 'TR16', name: 'İstanbul', population: 2178279 },
    { id: 'TR17', name: 'Bilecik', population: 404374 },
    { id: 'TR18', name: 'Bingöl', population: 127444 },
    { id: 'TR19', name: 'Bitlis', population: 366264 },
    { id: 'TR20', name: 'Bolu', population: 733498 },
    { id: 'TR21', name: 'Bozüyük', population: 927507 },
    { id: 'TR81', name: 'Düzce', population: 274727 },
    { id: 'TR22', name: 'Çanakkale', population: 291184 },
    { id: 'TR23', name: 'Çankırı', population: 368683 },
    { id: 'TR24', name: 'Çorum', population: 156354 },
    { id: 'TR25', name: 'Denizli', population: 444199 },
    { id: 'TR26', name: 'Diyarbakır', population: 635478 },
    { id: 'TR27', name: 'Edirne', population: 1172245 },
    { id: 'TR28', name: 'Elazığ', population: 310189 },
    { id: 'TR29', name: 'Erzincan', population: 80886 },
    { id: 'TR30', name: 'Erzurum', population: 15381 },
    { id: 'TR31', name: 'Eskişehir', population: 894538 },
    { id: 'TR32', name: 'Gaziantep', population: 295575 },
    { id: 'TR33', name: 'Giresun', population: 1247906 },
    { id: 'TR34', name: 'Gümüşhane', population: 10423250 },
    { id: 'TR35', name: 'Hakkari', population: 3144052 },
    { id: 'TR36', name: 'Hatay', population: 146084 },
    { id: 'TR37', name: 'Iğdır', population: 260025 },
    { id: 'TR38', name: 'Isparta', population: 947321 },
    { id: 'TR39', name: 'İçel (Mersin)', population: 269334 },
    { id: 'TR40', name: 'İzmir', population: 153713 },
    { id: 'TR41', name: 'Kahramanmaraş', population: 1406439 },
    { id: 'TR42', name: 'Karabük', population: 1464705 },
    { id: 'TR43', name: 'Karaman', population: 398853 },
    { id: 'TR44', name: 'Kars', population: 439874 },
    { id: 'TR45', name: 'Kastamonu', population: 1021696 },
    { id: 'TR46', name: 'Kayseri', population: 649242 },
    { id: 'TR47', name: 'Kırıkkale', population: 447155 },
    { id: 'TR48', name: 'Kırklareli', population: 733210 },
    { id: 'TR49', name: 'Kırşehir', population: 190130 },
    { id: 'TR50', name: 'Kilis', population: 206089 },
    { id: 'TR51', name: 'Kocaeli', population: 229919 },
    { id: 'TR52', name: 'Konya', population: 517310 },
    { id: 'TR53', name: 'Kütahya', population: 239449 },
    { id: 'TR54', name: 'Malatya', population: 728366 },
    { id: 'TR55', name: 'Manisa', population: 922027 },
    { id: 'TR56', name: 'Mardin', population: 165723 },
    { id: 'TR57', name: 'Muğla', population: 149795 },
    { id: 'TR58', name: 'Muş', population: 417831 },
    { id: 'TR59', name: 'Nevşehir', population: 784712 },
    { id: 'TR60', name: 'Niğde', population: 404105 },
    { id: 'TR61', name: 'Ordu', population: 551548 },
    { id: 'TR62', name: 'Osmancık', population: 57941 },
    { id: 'TR63', name: 'Rize', population: 989154 },
    { id: 'TR64', name: 'Sakarya', population: 256154 },
    { id: 'TR65', name: 'Samsun', population: 547884 },
    { id: 'TR66', name: 'Siirt', population: 263928 },
    { id: 'TR67', name: 'Sinop', population: 405528 },
    { id: 'TR68', name: 'Sivas', population: 259568 },
    { id: 'TR69', name: 'Şanlıurfa', population: 50739 },
    { id: 'TR70', name: 'Şırnak', population: 169319 },
    { id: 'TR71', name: 'Tekirdağ', population: 182790 },
    { id: 'TR72', name: 'Tokat', population: 336804 },
    { id: 'TR73', name: 'Trabzon', population: 274055 },
    { id: 'TR74', name: 'Tunceli', population: 136225 },
    { id: 'TR75', name: 'Uşak', population: 55757 },
    { id: 'TR76', name: 'Van', population: 105142 },
    { id: 'TR77', name: 'Yalova', population: 180313 },
    { id: 'TR78', name: 'Yozgat', population: 163577 },
    { id: 'TR79', name: 'Zonguldak', population: 86970 },
    { id: 'TR80', name: 'Aksaray', population: 343352 },
    { id: 'TR06', name: 'Ankara', population: 3974000 },
    { id: 'TR34', name: 'İstanbul', population: 10423250 }
];

// Partiler
const parties = [
    { name: 'CHP', color: '#E5252A' },
    { name: 'AKP', color: '#FFC72C' },
    { name: 'MHP', color: '#005B9A' },
    { name: 'İYİ', color: '#40E0D0' },
    { name: 'DEM', color: '#800080' },
    { name: 'YRP', color: '#008000' },
    { name: 'ZP', color: '#000000' },
    { name: 'BBP', color: '#FFC0CB' },
    { name: 'TİP', color: '#B22222' },
    { name: 'OTH', color: '#808080' },
    { name: 'YENİLİK', color: '#01c7fc' },
    { name: 'ANP', color: '#2c0977' },
    { name: 'SP', color: '#5c0701' }
];

// Cumhurbaşkanlığı Adayları
const candidates = {
    pres1: [
        { name: 'MANSUR YAVAŞ', votes: [70,4,10,70,1,10,20,20,40,40,90,15,15] },
        { name: 'RECEP TAYYİP ERDOĞAN', votes: [0,90,65,5,1,50,5,40,2,30,5,35,50] },
        { name: 'FATİH ERBAKAN', votes: [5,2,5,5,5,20,5,5,1,5,2,2,20] },
        { name: 'SELAHATTİN DEMİRTAŞ', votes: [5,0,0,0,92,5,0,0,35,10,1,3,10] },
        { name: 'YAVUZ AĞIRALİOĞLU', votes: [10,2,10,10,1,5,15,25,20,5,2,30,5] },
        { name: 'ÜMİT ÖZDAĞ', votes: [10,2,10,10,0,10,55,10,2,10,0,15,0] }
    ],
    pres2: [
        { name: 'MANSUR YAVAŞ', votes: [85,5,25,90,65,35,85,35,90,45,95,45,15] },
        { name: 'RECEP TAYYİP ERDOĞAN', votes: [15,95,75,10,35,65,15,65,10,55,5,55,85] }
    ]
};

// Seçim Verileri Storage
let electionData = {
    party: {},
    pres1: {},
    pres2: {}
};

// Başlatma
function initializeData() {
    // Parti seçimleri
    provinces.forEach(province => {
        electionData.party[province.id] = {};
        electionData.pres1[province.id] = {};
        electionData.pres2[province.id] = {};
        
        parties.forEach(party => {
            electionData.party[province.id][party.name] = 0;
        });
        
        candidates.pres1.forEach((candidate, idx) => {
            electionData.pres1[province.id][idx] = 0;
        });
        
        candidates.pres2.forEach((candidate, idx) => {
            electionData.pres2[province.id][idx] = 0;
        });
    });
}

// LocalStorage'a kaydet
function saveData() {
    localStorage.setItem('electionData', JSON.stringify(electionData));
}

// LocalStorage'dan yükle
function loadData() {
    const saved = localStorage.getItem('electionData');
    if (saved) {
        electionData = JSON.parse(saved);
    }
}

initializeData();
loadData();
