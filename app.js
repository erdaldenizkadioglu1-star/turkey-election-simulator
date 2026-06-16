// Tab Değiştir
function switchTab(tabName) {
    // Tüm tab içeriklerini gizle
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Tüm butonlardan active sınıfını kaldır
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Seçilen tab'ı göster
    document.getElementById(tabName).classList.add('active');
    
    // Seçilen butonu aktif yap
    event.target.classList.add('active');
    
    // İl listesini ve haritayı oluştur
    createProvinceInputs(tabName);
}

// İl Giriş Alanlarını Oluştur
function createProvinceInputs(mode) {
    const containerId = mode + 'ProvinceList';
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    provinces.forEach(province => {
        const provinceDiv = document.createElement('div');
        provinceDiv.className = 'province-item';
        
        let inputsHTML = '';
        
        if (mode === 'party') {
            inputsHTML = `<div class="party-inputs">`;
            parties.forEach(party => {
                inputsHTML += `
                    <div class="party-input">
                        <label>${party.name}</label>
                        <input type="number" min="0" max="100" step="0.1" 
                               data-province="${province.id}" 
                               data-party="${party.name}"
                               value="${electionData.party[province.id][party.name] || 0}"
                               onchange="updateData('party')">
                    </div>
                `;
            });
            inputsHTML += `</div>`;
        } else if (mode === 'pres1') {
            inputsHTML = `<div class="party-inputs">`;
            candidates.pres1.forEach((candidate, idx) => {
                inputsHTML += `
                    <div class="party-input">
                        <label>${candidate.name.substring(0, 10)}</label>
                        <input type="number" min="0" max="100" step="0.1" 
                               data-province="${province.id}" 
                               data-candidate="${idx}"
                               value="${electionData.pres1[province.id][idx] || 0}"
                               onchange="updateData('pres1')">
                    </div>
                `;
            });
            inputsHTML += `</div>`;
        } else if (mode === 'pres2') {
            inputsHTML = `<div class="party-inputs">`;
            candidates.pres2.forEach((candidate, idx) => {
                inputsHTML += `
                    <div class="party-input">
                        <label>${candidate.name.substring(0, 10)}</label>
                        <input type="number" min="0" max="100" step="0.1" 
                               data-province="${province.id}" 
                               data-candidate="${idx}"
                               value="${electionData.pres2[province.id][idx] || 0}"
                               onchange="updateData('pres2')">
                    </div>
                `;
            });
            inputsHTML += `</div>`;
        }
        
        provinceDiv.innerHTML = `
            <h4>${province.name}</h4>
            <p>Nüfus: ${province.population.toLocaleString('tr-TR')}</p>
            ${inputsHTML}
        `;
        
        container.appendChild(provinceDiv);
    });
}

// Verileri Güncelle
function updateData(mode) {
    const inputs = document.querySelectorAll(`#${mode}ProvinceList input`);
    
    inputs.forEach(input => {
        const province = input.dataset.province;
        const value = parseFloat(input.value) || 0;
        
        if (mode === 'party') {
            const party = input.dataset.party;
            electionData.party[province][party] = value;
        } else {
            const candidateIdx = parseInt(input.dataset.candidate);
            electionData[mode][province][candidateIdx] = value;
        }
    });
    
    saveData();
}

// Sonuçları Hesapla
function calculateResults(mode) {
    const results = {};
    let totalVotes = 0;
    
    if (mode === 'party') {
        parties.forEach(party => {
            results[party.name] = 0;
        });
        
        provinces.forEach(province => {
            const provinceVotes = electionData.party[province.id];
            const total = Object.values(provinceVotes).reduce((a, b) => a + b, 0);
            
            if (total > 0) {
                parties.forEach(party => {
                    const percentage = (provinceVotes[party.name] / 100) * province.population;
                    results[party.name] += percentage;
                });
                
                totalVotes += Object.values(provinceVotes).reduce((a, b) => a + b, 0) * (province.population / 100);
            }
        });
        
        displayResults(mode, results, totalVotes);
    } else {
        const candidatesList = mode === 'pres1' ? candidates.pres1 : candidates.pres2;
        candidatesList.forEach((candidate, idx) => {
            results[idx] = 0;
        });
        
        provinces.forEach(province => {
            const provinceVotes = electionData[mode][province.id];
            const total = Object.values(provinceVotes).reduce((a, b) => a + b, 0);
            
            if (total > 0) {
                Object.entries(provinceVotes).forEach((key, idx) => {
                    const percentage = (provinceVotes[idx] / 100) * province.population;
                    results[idx] = (results[idx] || 0) + percentage;
                });
                
                totalVotes += Object.values(provinceVotes).reduce((a, b) => a + b, 0) * (province.population / 100);
            }
        });
        
        displayPresidentialResults(mode, results, totalVotes);
    }
}

// Parti Sonuçlarını Göster
function displayResults(mode, results, totalVotes) {
    const resultsDiv = document.getElementById(mode + 'Results');
    const totalDiv = document.getElementById(mode + 'TotalVotes');
    const legendDiv = document.getElementById(mode + 'Legend');
    
    totalDiv.textContent = totalVotes.toLocaleString('tr-TR', { maximumFractionDigits: 0 });
    
    // Sonuçları sırala
    const sorted = Object.entries(results)
        .map(([party, votes]) => {
            const percentage = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
            return { party, votes, percentage };
        })
        .sort((a, b) => b.votes - a.votes);
    
    // Tablo oluştur
    let tableHTML = '<tr><th>Parti</th><th>Oy</th><th>%</th></tr>';
    sorted.forEach(item => {
        tableHTML += `
            <tr>
                <td><div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 15px; height: 15px; background: ${getPartyColor(item.party)}; border-radius: 3px;"></div>
                    ${item.party}
                </div></td>
                <td>${item.votes.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}</td>
                <td>${item.percentage.toFixed(2)}%</td>
            </tr>
        `;
    });
    resultsDiv.innerHTML = tableHTML;
    
    // Legend oluştur
    let legendHTML = '';
    sorted.forEach(item => {
        legendHTML += `
            <div class="legend-item">
                <div class="legend-color" style="background: ${getPartyColor(item.party)};"></div>
                <span>${item.party}: ${item.percentage.toFixed(1)}%</span>
            </div>
        `;
    });
    legendDiv.innerHTML = legendHTML;
    
    // Harita oluştur
    createMap(mode, results);
}

// Cumhurbaşkanlığı Sonuçlarını Göster
function displayPresidentialResults(mode, results, totalVotes) {
    const resultsDiv = document.getElementById(mode + 'Results');
    const totalDiv = document.getElementById(mode + 'TotalVotes');
    const legendDiv = document.getElementById(mode + 'Legend');
    const candidatesList = mode === 'pres1' ? candidates.pres1 : candidates.pres2;
    
    totalDiv.textContent = totalVotes.toLocaleString('tr-TR', { maximumFractionDigits: 0 });
    
    // Sonuçları sırala
    const sorted = Object.entries(results)
        .map(([idx, votes]) => {
            const candidateIdx = parseInt(idx);
            const percentage = totalVotes > 0 ? (votes / totalVotes) * 100 : 0;
            return { 
                name: candidatesList[candidateIdx].name, 
                votes, 
                percentage,
                idx: candidateIdx
            };
        })
        .sort((a, b) => b.votes - a.votes);
    
    // Tablo oluştur
    let tableHTML = '<tr><th>Aday</th><th>Oy</th><th>%</th></tr>';
    sorted.forEach(item => {
        const colors = ['#E5252A', '#FFC72C'];
        tableHTML += `
            <tr>
                <td><div style="display: flex; align-items: center; gap: 10px;">
                    <div style="width: 15px; height: 15px; background: ${colors[item.idx]}; border-radius: 3px;"></div>
                    ${item.name}
                </div></td>
                <td>${item.votes.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}</td>
                <td>${item.percentage.toFixed(2)}%</td>
            </tr>
        `;
    });
    resultsDiv.innerHTML = tableHTML;
    
    // Legend oluştur
    let legendHTML = '';
    sorted.forEach(item => {
        const colors = ['#E5252A', '#FFC72C'];
        legendHTML += `
            <div class="legend-item">
                <div class="legend-color" style="background: ${colors[item.idx]};"></div>
                <span>${item.name}: ${item.percentage.toFixed(1)}%</span>
            </div>
        `;
    });
    legendDiv.innerHTML = legendHTML;
    
    // Harita oluştur
    createPresidentialMap(mode, results);
}

// Parti Rengi Al
function getPartyColor(partyName) {
    const party = parties.find(p => p.name === partyName);
    return party ? party.color : '#808080';
}

// Harita Oluştur
function createMap(mode, results) {
    const mapContainer = document.getElementById(mode + 'MapContainer');
    
    // Kazanan partiyi belirle her il için
    const provinceWinners = {};
    provinces.forEach(province => {
        const votes = electionData.party[province.id];
        let maxVotes = 0;
        let winner = null;
        
        parties.forEach(party => {
            if (votes[party.name] > maxVotes) {
                maxVotes = votes[party.name];
                winner = party.name;
            }
        });
        
        provinceWinners[province.id] = winner;
    });
    
    // Basit harita HTML'i oluştur
    let mapHTML = '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; padding: 10px;">';
    
    provinces.forEach(province => {
        const winner = provinceWinners[province.id];
        const color = winner ? getPartyColor(winner) : '#ccc';
        const votes = electionData.party[province.id];
        const maxVote = Math.max(...Object.values(votes));
        
        mapHTML += `
            <div style="
                background: ${color};
                padding: 15px;
                border-radius: 8px;
                text-align: center;
                cursor: pointer;
                transition: all 0.3s;
                border: 2px solid #ddd;
                color: white;
                font-weight: bold;
                font-size: 0.9em;
            " title="${province.name}: ${winner || 'Veri yok'} (${maxVote}%)">
                ${province.name.substring(0, 3).toUpperCase()}
            </div>
        `;
    });
    
    mapHTML += '</div>';
    mapContainer.innerHTML = mapHTML;
}

// Cumhurbaşkanlığı Haritası Oluştur
function createPresidentialMap(mode, results) {
    const mapContainer = document.getElementById(mode + 'MapContainer');
    const candidatesList = mode === 'pres1' ? candidates.pres1 : candidates.pres2;
    
    // Kazanan adayı belirle her il için
    const provinceWinners = {};
    provinces.forEach(province => {
        const votes = electionData[mode][province.id];
        let maxVotes = 0;
        let winner = null;
        
        candidatesList.forEach((candidate, idx) => {
            if (votes[idx] > maxVotes) {
                maxVotes = votes[idx];
                winner = idx;
            }
        });
        
        provinceWinners[province.id] = winner;
    });
    
    // Basit harita HTML'i oluştur
    let mapHTML = '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; padding: 10px;">';
    const colors = ['#E5252A', '#FFC72C'];
    
    provinces.forEach(province => {
        const winner = provinceWinners[province.id];
        const color = winner !== null ? colors[winner] : '#ccc';
        const votes = electionData[mode][province.id];
        const maxVote = Math.max(...Object.values(votes));
        
        mapHTML += `
            <div style="
                background: ${color};
                padding: 15px;
                border-radius: 8px;
                text-align: center;
                cursor: pointer;
                transition: all 0.3s;
                border: 2px solid #ddd;
                color: white;
                font-weight: bold;
                font-size: 0.9em;
            " title="${province.name}: ${winner !== null ? candidatesList[winner].name : 'Veri yok'} (${maxVote}%)">
                ${province.name.substring(0, 3).toUpperCase()}
            </div>
        `;
    });
    
    mapHTML += '</div>';
    mapContainer.innerHTML = mapHTML;
}

// Verileri Sıfırla
function resetData(mode) {
    if (confirm('Tüm verileri sıfırlamak istediğinizden emin misiniz?')) {
        provinces.forEach(province => {
            if (mode === 'party') {
                parties.forEach(party => {
                    electionData.party[province.id][party.name] = 0;
                });
            } else {
                const candidatesList = mode === 'pres1' ? candidates.pres1 : candidates.pres2;
                candidatesList.forEach((candidate, idx) => {
                    electionData[mode][province.id][idx] = 0;
                });
            }
        });
        
        saveData();
        createProvinceInputs(mode);
        calculateResults(mode);
    }
}

// Sayfa Yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    createProvinceInputs('party');
    
    // İlk harita ve sonuçları göster
    const initialResults = {};
    parties.forEach(party => {
        initialResults[party.name] = 0;
    });
    
    displayResults('party', initialResults, 0);
});
