import {Component, signal, computed, HostListener} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatCardModule} from '@angular/material/card';
import {MatTableModule} from '@angular/material/table';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyOBJK2XAA0Fg9mSifgCkH1CRDnj2ajfDJASBdM94MfCfAMy1nrFaRtBb8zLCsT0v4/exec';

interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  label?: string;
}

interface AgencyRankingItem {
  agency: string;
  cost: number;
  domFer: number;
  status: string;
  riscoSacado: boolean;
  sapCode?: string;
  contractLink?: string;
  razaoSocial?: string;
  cnpj?: string;
  condicaoPagamento?: string;
  sapProvedor?: string;
  region?: string;
  shift?: string;
  contact?: ContactInfo;
  contacts?: ContactInfo[];
  sheAlert?: string;
  complianceAlert?: string;
  lastUpdate?: string;
  details?: {
    diaria: number;
    fee: number;
    vt: number;
    epi: number;
    seguroVida: number;
    exameMedico: number;
    consultaCadastral: number;
    cracha: number;
    outros: number;
    vr: number | string;
    diariaDomFer?: number;
    feeDomFer?: number;
  };
}

interface CnpjResult {
  nomeEmpresarial: string;
  nomeFantasia?: string;
  situacaoCadastral: string;
  dataAbertura: string;
  capitalSocial: number;
  cnpj: string;
  cnaePrincipal: {
    codigo: string;
    descricao: string;
  };
  endereco: {
    logradouro: string;
    numero: string;
    complemento?: string;
    bairro: string;
    municipio: string;
    uf: string;
    cep: string;
  };
  socios?: {
    nome: string;
    qualificacao: string;
  }[];
}

interface AppNotification {
  title: string;
  content: string;
}

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatCardModule,
    MatTableModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  view = signal<'selection' | 'diarista-menu' | 'diarista' | 'contract-details' | 'full-ranking' | 'contacts-list' | 'login' | 'admin-beta' | 'agency-selected' | 'capacidade-atendimento'>('selection');
  
  // Capacidade de Atendimento state
  selectedCad = signal<string>('');
  cadSearchTerm = signal<string>('');
  showCadDropdown = signal<boolean>(false);
  selectedOperationType = signal<string>('');
  operationTypes = ['Crossdocking', 'Service Center', 'Sortation Center'];
  cadList = ['CAD Cajamar', 'CAD Louveira', 'CAD Extrema', 'CAD Gravataí', 'CAD Salvador', 'CAD Fortaleza'];

  filteredCadList = computed(() => {
    const term = this.cadSearchTerm().toLowerCase().trim();
    if (!term) return this.cadList;
    return this.cadList.filter(cad => cad.toLowerCase().includes(term));
  });
  showSplash = signal<boolean>(true);
  revealContent = signal<boolean>(false);
  showInfoModal = signal<boolean>(false);
  
  // Search state
  searchTerm = signal<string>('');
  rankingSearchTerm = signal<string>('');
  selectedAgencyFromSearch = signal<AgencyRankingItem | null>(null);
  
  // Notifications state
  notifications = signal<AppNotification[]>([]);
  showNotifications = signal<boolean>(false);
  showNotificationsModal = signal<boolean>(false);
  
  // Critical Alerts Popup state
  criticalAlerts = signal<AppNotification[]>([]);
  showCriticalAlertsPopup = signal<boolean>(false);
  
  // Auth state
  username = signal<string>('');
  password = signal<string>('');
  loginError = signal<string | null>(null);
  isAuthenticated = signal<boolean>(false);

  // Mock Admin List
  private readonly ADMIN_LIST = [
    { user: 'admin', pass: 'meli2026' },
    { user: 'logistica_procurement', pass: 'base2026' }
  ];

  regions = ['Sul', 'Sudeste', 'Norte', 'Nordeste', 'Centro-Oeste'];
  shifts = [1, 2, 3];

  constructor() {
    // Splash screen logic
    setTimeout(() => {
      this.revealContent.set(true);
      setTimeout(() => {
        this.showSplash.set(false);
        // Show mandatory info modal
        this.showInfoModal.set(true);
        
        // Automatic Pop-up for notifications if they exist and no critical alerts
        if (this.notifications().length > 0 && !this.showCriticalAlertsPopup()) {
          this.showNotificationsModal.set(true);
        }
      }, 1000); // 1s animation duration
    }, 1000); // Show static splash for 1 second

    // Fetch notifications on init
    this.fetchNotifications();
    
    // Initial data load for global view
    this.handleInitialLoad();
  }

  private async handleInitialLoad() {
    this.hasSearched.set(true);
    await this.fetchData(this.selectedRegion(), String(this.selectedShift()));
  }

  private async fetchNotifications() {
    this.loading.set(true);
    try {
      const response = await fetch(SCRIPT_URL);
      const json = await response.json();
      console.log("Notifications JSON:", json);
      const nData = json["Notificações/Avisos"] || [];
      const aData = json["Alertas"] || []; // New sheet for critical alerts
      const cData = json["3. Contatos das agências"] || [];
      
      this.contactsData.set(cData);
      
      const mappedNotifications = nData
        .filter((n: Record<string, unknown>) => n["Titúlo do Aviso"] && n["Conteúdo do Aviso"])
        .map((n: Record<string, unknown>) => ({
          title: String(n["Titúlo do Aviso"]),
          content: String(n["Conteúdo do Aviso"])
        }));
      
      this.notifications.set(mappedNotifications);

      const mappedAlerts = aData
        .filter((a: Record<string, unknown>) => a["Titúlo do Aviso"] && a["Conteúdo do Aviso"])
        .map((a: Record<string, unknown>) => ({
          title: String(a["Titúlo do Aviso"]),
          content: String(a["Conteúdo do Aviso"])
        }));
      
      this.criticalAlerts.set(mappedAlerts);
      console.log("Mapped Alerts:", mappedAlerts);
      
      // Trigger popup if there are critical alerts
      if (mappedAlerts.length > 0) {
        console.log("Showing critical alerts popup");
        this.showCriticalAlertsPopup.set(true);
      }
    } catch (err) {
      console.error("Erro ao buscar notificações:", err);
    } finally {
      this.loading.set(false);
    }
  }

  handleLogin() {
    const user = this.username();
    const pass = this.password();
    
    const admin = this.ADMIN_LIST.find(a => a.user === user && a.pass === pass);
    
    if (admin) {
      this.isAuthenticated.set(true);
      this.loginError.set(null);
      this.view.set('admin-beta');
    } else {
      this.loginError.set('Acesso negado. Usuário ou senha incorretos.');
    }
  }

  logout() {
    this.isAuthenticated.set(false);
    this.username.set('');
    this.password.set('');
    this.view.set('selection');
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.notifications-container')) {
      this.showNotifications.set(false);
    }
    if (!target.closest('.agency-dropdown-container')) {
      this.showAgencyDropdown.set(false);
    }
    if (!target.closest('.cad-dropdown-container')) {
      this.showCadDropdown.set(false);
    }
  }
  
  selectedRegion = signal<string>('');
  selectedShift = signal<number | null>(null);
  selectedDay = signal<string>('Segunda a Sexta');
  daysOfWeek = ['Segunda a Sexta', 'Sábado', 'Domingos e Feriados'];
  
  // Agency Multi-select state
  selectedAgencies = signal<string[]>([]);
  agencySearchTerm = signal<string>('');
  showAgencyDropdown = signal<boolean>(false);

  contactsSearchTerm = signal<string>('');
  showContactModal = signal<boolean>(false);
  showCostDetails = signal<boolean>(false);

  // Cost Detailing State
  selectedAgencyForDetails = signal<AgencyRankingItem | null>(null);
  showDetailsModal = signal<boolean>(false);

  isWeekend = computed(() => {
    const day = this.selectedDay();
    return day === 'Sábado' || day === 'Domingos e Feriados';
  });

  selectedAgencyTotal = computed(() => {
    const agency = this.selectedAgencyForDetails();
    if (!agency || !agency.details) return 0;
    
    const d = agency.details;
    const isW = this.isWeekend();
    
    const base = isW ? (d.diariaDomFer || 0) : (d.diaria || 0);
    const fee = isW ? (d.feeDomFer || 0) : (d.fee || 0);
    const vrValue = typeof d.vr === 'number' ? d.vr : 0;
    
    return base + fee + (d.vt || 0) + (d.epi || 0) + (d.seguroVida || 0) + 
           (d.exameMedico || 0) + (d.consultaCadastral || 0) + (d.cracha || 0) + (d.outros || 0) + vrValue;
  });

  // API State
  loading = signal<boolean>(false);
  error = signal<string | null>(null);
  rawData = signal<Record<string, unknown>[]>([]);
  contactsData = signal<Record<string, unknown>[]>([]);
  globalSearchActive = signal<boolean>(false);
  globalSearchAgencyName = signal<string>('');
  hasSearched = signal<boolean>(false);

  // CNPJ Search State
  cnpjSearchTerm = signal<string>('');
  cnpjSearchResult = signal<CnpjResult | null>(null);
  cnpjSearchLoading = signal<boolean>(false);
  cnpjSearchError = signal<string | null>(null);
  showCnpjModal = signal<boolean>(false);

  supplierCount = computed(() => {
    return this.ranking().length;
  });

  // Contact Details State
  selectedAgencyForContact = signal<AgencyRankingItem | null>(null);

  async handleSearch() {
    const region = this.selectedRegion();
    const shift = this.selectedShift();

    if (!region || shift === null) {
      return;
    }

    this.globalSearchActive.set(false);
    this.hasSearched.set(true);
    await this.fetchData(region, String(shift));
  }

  private async fetchData(selectedRegiao: string, selectedTurno: string) {
    this.loading.set(true);
    this.error.set(null);
    try {
      const url = new URL(SCRIPT_URL);
      if (selectedRegiao) {
        url.searchParams.append('regiao', selectedRegiao);
      }
      if (selectedTurno && selectedTurno !== 'null') {
        url.searchParams.append('turno', selectedTurno);
      }

      const response = await fetch(url.toString());
      const json = await response.json();
      
      console.log("Dados recebidos do Google:", json);

      const data = json["0.1 Base diárias (NÃO MEXER)"] || [];
      const cData = json["3. Contatos das agências"] || [];
      const nData = json["Notificações/Avisos"] || [];

      this.rawData.set(data);
      this.contactsData.set(cData);

      // Initialize selected agencies with all available agencies from the data
      const uniqueAgencies = Array.from(new Set(data.map((r: Record<string, unknown>) => String(r["Agência"] || '').trim()))).filter(a => a);
      this.selectedAgencies.set(uniqueAgencies as string[]);
      
      // Update notifications if present in search result too
      if (nData.length > 0) {
        const mappedNotifications = nData
          .filter((n: Record<string, unknown>) => n["Titúlo do Aviso"] && n["Conteúdo do Aviso"])
          .map((n: Record<string, unknown>) => ({
            title: String(n["Titúlo do Aviso"]),
            content: String(n["Conteúdo do Aviso"])
          }));
        this.notifications.set(mappedNotifications);
      }
      
      if (data.length === 0) {
        this.error.set('Nenhum dado encontrado para esta combinação.');
      }
    } catch {
      this.error.set('Erro de conexão com a planilha.');
    } finally {
      this.loading.set(false);
    }
  }

  onFilterChange() {
    this.handleSearch();
  }

  handleGlobalSearch() {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return;

    const contacts = this.contactsData();
    // Busca por nome da empresa, grupo ou código SAP
    const found = contacts.find(c => {
      const name = String(c["Empresa"] || '').toLowerCase();
      const group = String(c["Grupo"] || '').toLowerCase();
      const sap = String(c["Código provedor SAP"] || '').toLowerCase();
      return name.includes(term) || group.includes(term) || sap.includes(term);
    });

    if (found) {
      const agencyName = String(found["Empresa"] || '').trim();
      this.globalSearchAgencyName.set(agencyName);
      this.globalSearchActive.set(true);
      this.hasSearched.set(true);
      this.view.set('diarista');
      this.searchTerm.set(''); // Limpa o termo para não filtrar duplamente no ranking
    } else {
      alert("Fornecedor não localizado na base atual");
    }
  }

  toggleContactModal(show: boolean, agency?: AgencyRankingItem) {
    if (agency) {
      this.selectedAgencyForContact.set(agency);
    }
    this.showContactModal.set(show);
  }

  openDetailsModal(agency: AgencyRankingItem) {
    this.selectedAgencyForDetails.set(agency);
    this.showDetailsModal.set(true);
  }

  closeDetailsModal() {
    this.showDetailsModal.set(false);
    this.selectedAgencyForDetails.set(null);
  }

  backToDiarista() {
    this.view.set('diarista');
    this.selectedAgencyForContact.set(null);
    this.rankingSearchTerm.set('');
  }

  openFullRanking() {
    this.rankingSearchTerm.set('');
    this.view.set('full-ranking');
  }
  
  private parseCurrency(value: unknown): number {
    if (typeof value === 'number') return value;
    if (!value) return 0;
    let s = String(value).trim();
    if (!s || s.toLowerCase() === 'não informado') return 0;
    
    // Remove currency symbols and spaces
    s = s.replace(/[R$\s]/g, "");
    
    // If it has a comma, it's likely Brazilian format: 1.234,56 or 1234,56
    if (s.includes(",")) {
      s = s.replace(/\./g, "").replace(",", ".");
    }
    
    const num = parseFloat(s);
    return isNaN(num) ? 0 : num;
  }

  private findKey(row: Record<string, unknown>, ...patterns: string[]): string | undefined {
    const keys = Object.keys(row);
    return keys.find(k => patterns.every(p => k.toLowerCase().includes(p.toLowerCase())));
  }

  private parseContacts(contactRow: Record<string, unknown> | null | undefined): ContactInfo[] {
    if (!contactRow) return [];
    
    // Split by line break to handle multiple contacts
    const names = String(contactRow["Nome"] || '').split('\n');
    const phones = String(contactRow["Telefone"] || '').split('\n');
    const emails = String(contactRow["E-mail"] || '').split('\n');
    
    const maxLines = Math.max(names.length, phones.length, emails.length);
    const contacts: ContactInfo[] = [];
    
    const labels = ["Contato Primário", "Contato Secundário", "Contato Terciário"];
    
    for (let i = 0; i < maxLines; i++) {
      const name = (names[i] || '').trim();
      const phone = (phones[i] || '').trim();
      const email = (emails[i] || '').trim();
      
      if (name || phone || email) {
        contacts.push({
          name: name || 'Não informado',
          phone: phone || 'Não informado',
          email: email || 'Não informado',
          label: labels[i] || `${i + 1}º Contato`
        });
      }
    }
    
    return contacts;
  }

  copyToClipboard(text: string) {
    if (!text || text === 'Não informado') return;
    navigator.clipboard.writeText(text).then(() => {
      // Feedback visual simples via console ou alerta se necessário
      console.log('Copiado:', text);
    });
  }

  copyAllEmails(contacts: ContactInfo[] | undefined) {
    if (!contacts || contacts.length === 0) return;
    const emails = Array.from(new Set(
      contacts
        .map(c => c.email.trim())
        .filter(e => e && e.toLowerCase() !== 'não informado')
    )).join('; ');
    
    if (emails) {
      this.copyToClipboard(emails);
    }
  }

  copyAllEmailsFromBase() {
    const list = this.allContacts();
    const allEmails = new Set<string>();
    
    list.forEach(item => {
      item.contacts?.forEach(c => {
        const email = c.email.trim();
        if (email && email.toLowerCase() !== 'não informado') {
          allEmails.add(email);
        }
      });
    });
    
    const emailsString = Array.from(allEmails).join('; ');
    if (emailsString) {
      this.copyToClipboard(emailsString);
    }
  }

  ranking = computed(() => {
    const data = this.rawData();
    const cData = this.contactsData();
    const region = this.selectedRegion();
    const shift = this.selectedShift();
    const day = this.selectedDay();
    const term = this.searchTerm().toLowerCase().trim();
    const rankingTerm = this.rankingSearchTerm().toLowerCase().trim();
    const isGlobalSearch = this.globalSearchActive();
    const globalAgency = this.globalSearchAgencyName();
    
    if (!data || data.length === 0) return [];
    if (!isGlobalSearch && (!region || shift === null)) return [];
    
    // Contagem de ocorrências na aba de contatos para identificar duplicidades (Grupos)
    const nameCounts = new Map<string, number>();
    cData.forEach(c => {
      const name = String(c["Empresa"] || '').trim();
      if (name) {
        nameCounts.set(name, (nameCounts.get(name) || 0) + 1);
      }
    });

    return data
      .filter(row => {
        // Se for busca global, filtra apenas pela agência
        if (isGlobalSearch) {
          return String(row["Agência"] || '').trim().toLowerCase() === globalAgency.toLowerCase();
        }

        const agencyName = String(row["Agência"] || '').trim();
        const selectedAgencies = this.selectedAgencies();
        
        // Filter by selected agencies
        if (!selectedAgencies.includes(agencyName)) return false;

        const rRegiao = String(row["Região"] || '').trim().toLowerCase();
        const rTurno = String(row["Turno"] || '').trim();
        
        // Only filter if a selection is made, otherwise show all (Global View)
        const matchesRegion = !region || rRegiao === region.toLowerCase();
        const matchesShift = shift === null || rTurno === String(shift);
        
        if (!matchesRegion || !matchesShift) return false;

        // Filtro por Período (Coluna F)
        const periodo = String(row["Período"] || '').trim();
        let matchesDay = false;
        if (day === 'Segunda a Sexta') {
          matchesDay = periodo.includes('Segunda a Sexta') || periodo.includes('Segunda a Sabado');
        } else if (day === 'Sábado') {
          matchesDay = periodo.includes('Segunda a Sabado') || periodo.includes('Sábado');
        } else if (day === 'Domingos e Feriados') {
          matchesDay = periodo.includes('Segunda a Sabado') || periodo.includes('Domingo');
        }
        
        if (!matchesDay) return false;

        // Se houver termo de busca no ranking completo, filtrar por nome ou SAP
        if (rankingTerm) {
          const agencyName = String(row["Agência"] || '').toLowerCase();
          const contactRow = cData.find(c => String(c["Empresa"] || '').trim() === String(row["Agência"] || '').trim());
          const sapCode = contactRow ? String(contactRow["Código provedor SAP"] || '').toLowerCase() : '';
          
          if (!agencyName.includes(rankingTerm) && !sapCode.includes(rankingTerm)) return false;
        }

        // Se houver termo de busca global, filtrar por nome ou SAP
        if (term) {
          const agencyName = String(row["Agência"] || '').toLowerCase();
          const contactRow = cData.find(c => String(c["Empresa"] || '').trim() === String(row["Agência"] || '').trim());
          const sapCode = contactRow ? String(contactRow["Código provedor SAP"] || '').toLowerCase() : '';
          
          return agencyName.includes(term) || sapCode.includes(term);
        }

        return true;
      })
      .map(row => {
        // Lógica de Parsing: trata a conversão de strings monetárias (R$) para números
        const agencyName = String(row["Agência"] || 'N/A');
        
        // Seleção da coluna de preço baseada no dia
        let rawValue;
        const isDomFer = day === 'Domingos e Feriados';
        
        // Find keys robustly
        const diariaKey = this.findKey(row, "Diária") || "Diária";
        const feeKey = this.findKey(row, "Fee", "diária") || "Fee sobre diária";
        const diariaDomFerKey = this.findKey(row, "Diária", "Dom") || this.findKey(row, "Diária", "Fer") || "Diária Dom e Fer";
        const feeDomFerKey = this.findKey(row, "Fee", "Dom") || this.findKey(row, "Fee", "Fer") || "Fee Dom e Fer";
        
        const vt = this.parseCurrency(row["VT"]);
        const epi = this.parseCurrency(row["EPI"]);
        const seguroVida = this.parseCurrency(row["Seguro de vida"]);
        const exameMedico = this.parseCurrency(row["Exame médico"]);
        const consultaCadastral = this.parseCurrency(row["Consulta cadastral"]);
        const cracha = this.parseCurrency(row["Crachá"]);
        const outros = this.parseCurrency(row["Outros"]);
        const rawVr = row["VR"];
        const vr = (rawVr === undefined || rawVr === null || String(rawVr).trim() === '' || String(rawVr).trim().toUpperCase() === 'N/A') 
          ? (rawVr === undefined || rawVr === null || String(rawVr).trim() === '' ? '' : String(rawVr).trim())
          : this.parseCurrency(rawVr);

        if (isDomFer) {
          const diariaDomFer = this.parseCurrency(row[diariaDomFerKey]);
          const feeDomFer = this.parseCurrency(row[feeDomFerKey]);
          const vrValue = typeof vr === 'number' ? vr : 0;
          
          // Total is sum of Q + R + Adicionais
          rawValue = diariaDomFer + feeDomFer + vt + epi + seguroVida + exameMedico + consultaCadastral + cracha + outros + vrValue;
        } else {
          // The spreadsheet might already have a total, but the user wants to ENSURE VR is added to "TOTAL COMPOSIÇÃO"
          const diaria = this.parseCurrency(row[diariaKey]);
          const fee = this.parseCurrency(row[feeKey]);
          const vrValue = typeof vr === 'number' ? vr : 0;
          rawValue = diaria + fee + vt + epi + seguroVida + exameMedico + consultaCadastral + cracha + outros + vrValue;
        }
        
        const valorNumerico = rawValue;

        const domFerKey = Object.keys(row).find(k => k.includes("Dom") || k.includes("Feriado"));
        const rawDomFer = domFerKey ? row[domFerKey] : 0;
        const domFerNumerico = this.parseCurrency(rawDomFer);

        // Cruzamento de dados com a aba de contatos (VLOOKUP)
        const contactRow = cData.find(c => String(c["Empresa"] || '').trim() === agencyName.trim());
        
        // Risco Sacado agora vem da aba de contatos (Aba 3, Coluna K)
        const rawRiscoSacado = contactRow ? String(contactRow["Risco Sacado"] || '').trim().toLowerCase() : '';
        const riscoSacado = rawRiscoSacado === 'adere';
        
        // Identificação de Grupo (Duplicidade na aba de contatos)
        const isGroup = (nameCounts.get(agencyName.trim()) || 0) > 1;
        const displayName = isGroup ? `GRUPO ${agencyName}` : agencyName;

        return {
          agency: displayName,
          region: String(row["Região"] || ''),
          shift: String(row["Turno"] || ''),
          cost: valorNumerico,
          domFer: domFerNumerico,
          status: String(row["Status"] || 'Ativo'),
          riscoSacado: riscoSacado,
          sapCode: String(row["Código SAP"] || row["SAP"] || ''),
          contractLink: String(row["Link Contrato"] || (contactRow ? contactRow["Pasta de Contratos"] : '') || '').trim(),
          razaoSocial: contactRow ? String(contactRow["Razão Social"] || 'Dados não cadastrados') : 'Dados não cadastrados',
          cnpj: contactRow ? String(contactRow["CNPJ"] || 'Dados não cadastrados') : 'Dados não cadastrados',
          condicaoPagamento: contactRow ? String(contactRow["Condição de pagamento"] || 'Dados não cadastrados') : 'Dados não cadastrados',
          sapProvedor: (() => {
            const sapVal = contactRow ? String(contactRow["Código provedor SAP"] || '').trim() : '';
            return sapVal ? `SAP: ${sapVal}` : 'SAP: Não informado';
          })(),
          sheAlert: contactRow ? String(contactRow["Alerta SHE"] || '') : '',
          complianceAlert: contactRow ? String(contactRow["Restrição Compliance"] || '') : '',
          lastUpdate: String(row["Última Atualização"] || 'Não informada'),
          contacts: this.parseContacts(contactRow),
          contact: contactRow ? {
            name: String(contactRow["Nome"] || 'Não informado'),
            phone: String(contactRow["Telefone"] || 'Não informado'),
            email: String(contactRow["E-mail"] || 'Não informado')
          } : undefined,
          details: {
            diaria: this.parseCurrency(row[diariaKey]),
            fee: this.parseCurrency(row[feeKey]),
            vt: vt,
            epi: epi,
            seguroVida: seguroVida,
            exameMedico: exameMedico,
            consultaCadastral: consultaCadastral,
            cracha: cracha,
            outros: outros,
            vr: vr,
            diariaDomFer: this.parseCurrency(row[diariaDomFerKey]),
            feeDomFer: this.parseCurrency(row[feeDomFerKey])
          }
        };
      })
      .filter(item => item.cost > 0)
      .sort((a, b) => a.cost - b.cost);
  });

  selectedAgencyPrice = computed(() => {
    const agency = this.selectedAgencyFromSearch();
    const region = this.selectedRegion();
    const shift = this.selectedShift();
    const day = this.selectedDay();
    const data = this.rawData();

    if (!agency || !region || shift === null || !data) return null;

    const row = data.find(r => 
      String(r["Agência"] || '').trim() === agency.agency.trim() &&
      String(r["Região"] || '').trim().toLowerCase() === region.toLowerCase() &&
      String(r["Turno"] || '').trim() === String(shift)
    );

    if (!row) return null;

    const cData = this.contactsData();
    const contactRow = cData.find(c => String(c["Empresa"] || '').trim() === agency.agency.trim());
    const contacts = this.parseContacts(contactRow);

    let cost;
    const isDomFer = day === 'Domingos e Feriados';

    // Find keys robustly
    const diariaKey = this.findKey(row, "Diária") || "Diária";
    const feeKey = this.findKey(row, "Fee", "diária") || "Fee sobre diária";
    const diariaDomFerKey = this.findKey(row, "Diária", "Dom") || this.findKey(row, "Diária", "Fer") || "Diária Dom e Fer";
    const feeDomFerKey = this.findKey(row, "Fee", "Dom") || this.findKey(row, "Fee", "Fer") || "Fee Dom e Fer";
    
    const vt = this.parseCurrency(row["VT"]);
    const epi = this.parseCurrency(row["EPI"]);
    const seguroVida = this.parseCurrency(row["Seguro de vida"]);
    const exameMedico = this.parseCurrency(row["Exame médico"]);
    const consultaCadastral = this.parseCurrency(row["Consulta cadastral"]);
    const cracha = this.parseCurrency(row["Crachá"]);
    const outros = this.parseCurrency(row["Outros"]);
    const rawVr = row["VR"];
    const vr = (rawVr === undefined || rawVr === null || String(rawVr).trim() === '' || String(rawVr).trim().toUpperCase() === 'N/A') 
      ? (rawVr === undefined || rawVr === null || String(rawVr).trim() === '' ? '' : String(rawVr).trim())
      : this.parseCurrency(rawVr);

    if (isDomFer) {
      const diariaDomFer = this.parseCurrency(row[diariaDomFerKey]);
      const feeDomFer = this.parseCurrency(row[feeDomFerKey]);
      const vrValue = typeof vr === 'number' ? vr : 0;
      
      cost = diariaDomFer + feeDomFer + vt + epi + seguroVida + exameMedico + consultaCadastral + cracha + outros + vrValue;
    } else {
      const diaria = this.parseCurrency(row[diariaKey]);
      const fee = this.parseCurrency(row[feeKey]);
      const vrValue = typeof vr === 'number' ? vr : 0;
      cost = diaria + fee + vt + epi + seguroVida + exameMedico + consultaCadastral + cracha + outros + vrValue;
    }

    const domFerKey = Object.keys(row).find(k => k.includes("Dom") || k.includes("Feriado"));
    const rawDomFer = domFerKey ? row[domFerKey] : 0;
    const domFer = this.parseCurrency(rawDomFer);

    return {
      cost,
      domFer,
      contacts,
      lastUpdate: String(row["Última Atualização"] || 'Não informada'),
      contractLink: String(contactRow ? contactRow["Pasta de Contratos"] : ''),
      details: {
        diaria: this.parseCurrency(row[diariaKey]),
        fee: this.parseCurrency(row[feeKey]),
        vt: vt,
        epi: epi,
        seguroVida: seguroVida,
        exameMedico: exameMedico,
        consultaCadastral: consultaCadastral,
        cracha: cracha,
        outros: outros,
        vr: vr,
        diariaDomFer: this.parseCurrency(row[diariaDomFerKey]),
        feeDomFer: this.parseCurrency(row[feeDomFerKey])
      }
    };
  });

  bestOption = computed(() => {
    const list = this.ranking();
    return list.length > 0 ? list[0] : null;
  });

  bestOptionTotal = computed(() => {
    const best = this.bestOption();
    if (!best || !best.details) return 0;
    
    const d = best.details;
    const isW = this.selectedDay() === 'Domingos e Feriados';
    
    const base = isW ? (d.diariaDomFer || 0) : (d.diaria || 0);
    const fee = isW ? (d.feeDomFer || 0) : (d.fee || 0);
    const vrValue = typeof d.vr === 'number' ? d.vr : 0;
    
    return base + fee + (d.vt || 0) + (d.epi || 0) + (d.seguroVida || 0) + 
           (d.exameMedico || 0) + (d.consultaCadastral || 0) + (d.cracha || 0) + (d.outros || 0) + vrValue;
  });

  comparative = computed(() => {
    const list = this.ranking();
    const term = this.searchTerm().toLowerCase().trim();
    const isGlobalSearch = this.globalSearchActive();
    
    if (isGlobalSearch) {
      return list;
    }
    
    if (!term) {
      // Show all agencies in the ranking
      return list;
    }
    
    // Search view: filter the entire list so users can find any agency
    return list.filter(item => 
      item.agency.toLowerCase().includes(term)
    );
  });

  allContacts = computed(() => {
    const cData = this.contactsData();
    const term = this.contactsSearchTerm().toLowerCase().trim();
    
    if (!cData || cData.length === 0) return [];

    // Agrupamento por "Grupo" ou "Empresa"
    const groups = new Map<string, Record<string, unknown>[]>();
    cData.forEach(row => {
      const groupName = String(row["Grupo"] || row["Empresa"] || '').trim();
      if (!groupName) return;
      if (!groups.has(groupName)) {
        groups.set(groupName, []);
      }
      groups.get(groupName)!.push(row);
    });

    const list = Array.from(groups.entries()).map(([groupName, rows]) => {
      // Consolidação de códigos SAP
      const sapCodes = Array.from(new Set(
        rows.map(r => String(r["Código provedor SAP"] || '').trim()).filter(s => s)
      )).join(' / ');

      // Consolidação de links de contrato
      const contractLink = rows.map(r => String(r["Pasta de Contratos"] || '').trim()).find(l => l) || '';

      // Consolidação de contatos sem duplicidade de e-mail e mantendo hierarquia
      const consolidatedContacts: ContactInfo[] = [];
      const seenEmails = new Set<string>();

      rows.forEach(row => {
        const rowContacts = this.parseContacts(row);
        rowContacts.forEach(c => {
          const emailKey = c.email.toLowerCase().trim();
          if (emailKey && emailKey !== 'não informado') {
            if (!seenEmails.has(emailKey)) {
              seenEmails.add(emailKey);
              consolidatedContacts.push(c);
            }
          } else {
            const isDuplicate = consolidatedContacts.some(existing => 
              existing.name === c.name && existing.phone === c.phone
            );
            if (!isDuplicate) {
              consolidatedContacts.push(c);
            }
          }
        });
      });

      // Re-rotulagem para manter a hierarquia visual
      const labels = ["Contato Primário", "Contato Secundário", "Contato Terciário"];
      const relabeledContacts = consolidatedContacts.map((c, i) => ({
        ...c,
        label: labels[i] || `${i + 1}º Contato`
      }));

      return {
        agency: groupName,
        sapCode: sapCodes || 'Não informado',
        contractLink: contractLink,
        contacts: relabeledContacts
      };
    }).sort((a, b) => a.agency.localeCompare(b.agency));

    if (!term) return list;

    return list.filter(item => 
      item.agency.toLowerCase().includes(term) || 
      item.sapCode.toLowerCase().includes(term)
    );
  });

  async searchCnpj() {
    // Remove todos os caracteres não numéricos conforme solicitado
    const cnpj = this.cnpjSearchTerm().replace(/\D/g, '');
    
    if (cnpj.length !== 14) {
      this.cnpjSearchError.set('CNPJ inválido. Deve conter 14 dígitos.');
      return;
    }

    this.cnpjSearchLoading.set(true);
    this.cnpjSearchError.set(null);
    this.cnpjSearchResult.set(null);
    this.showCnpjModal.set(true);

    try {
      // Chamada via Proxy local para evitar erro de CORS
      // O servidor (server.ts) fará a requisição para https://receitaws.com.br/v1/cnpj/${cnpj}
      const response = await fetch(`/api/cnpj/${cnpj}`);
      
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Limite de requisições excedido (3 por minuto). Tente novamente em breve.');
        }
        throw new Error('Serviço de consulta indisponível no momento.');
      }

      const data = await response.json();
      
      if (data.status === 'ERROR') {
        throw new Error(data.message || 'CNPJ não encontrado ou erro na consulta.');
      }

      // Mapeamento do schema da ReceitaWS para a nossa interface CnpjResult
      const mappedData: CnpjResult = {
        nomeEmpresarial: data.nome,
        nomeFantasia: data.fantasia,
        situacaoCadastral: data.situacao,
        dataAbertura: data.abertura,
        capitalSocial: typeof data.capital_social === 'string' 
          ? parseFloat(data.capital_social.replace(/\./g, '').replace(',', '.')) 
          : (data.capital_social || 0),
        cnpj: data.cnpj,
        cnaePrincipal: {
          codigo: data.atividade_principal?.[0]?.code || '',
          descricao: data.atividade_principal?.[0]?.text || 'Não informado'
        },
        endereco: {
          logradouro: data.logradouro || '',
          numero: data.numero || '',
          complemento: data.complemento || '',
          bairro: data.bairro || '',
          municipio: data.municipio || '',
          uf: data.uf || '',
          cep: data.cep || ''
        },
        socios: data.qsa?.map((s: { nome: string; qual: string }) => ({
          nome: s.nome || 'Não informado',
          qualificacao: s.qual || 'Não informado'
        })) || []
      };
      
      this.cnpjSearchResult.set(mappedData);

    } catch (error: unknown) {
      console.error('Erro na consulta de CNPJ:', error);
      const message = error instanceof Error ? error.message : 'Ocorreu um erro inesperado na consulta.';
      this.cnpjSearchError.set(message);
    } finally {
      this.cnpjSearchLoading.set(false);
    }
  }

  closeCnpjModal() {
    this.showCnpjModal.set(false);
    this.cnpjSearchResult.set(null);
    this.cnpjSearchError.set(null);
  }

  // Agency Dropdown Logic
  availableAgencies = computed(() => {
    const data = this.rawData();
    const unique = Array.from(new Set(data.map(r => String(r["Agência"] || '').trim()))).filter(a => a);
    return unique.sort((a, b) => a.localeCompare(b));
  });

  filteredAgenciesForDropdown = computed(() => {
    const agencies = this.availableAgencies();
    const term = this.agencySearchTerm().toLowerCase().trim();
    if (!term) return agencies;
    return agencies.filter(a => a.toLowerCase().includes(term));
  });

  isAllAgenciesSelected = computed(() => {
    const available = this.availableAgencies();
    const selected = this.selectedAgencies();
    return available.length > 0 && available.every(a => selected.includes(a));
  });

  isNumber(val: unknown): boolean {
    return typeof val === 'number';
  }

  agencyFilterSummary = computed(() => {
    const selected = this.selectedAgencies();
    const total = this.availableAgencies().length;
    if (selected.length === 0) return 'Nenhuma agência selecionada';
    if (selected.length === total) return 'Todas as agências';
    return `${selected.length} agência${selected.length > 1 ? 's' : ''} selecionada${selected.length > 1 ? 's' : ''}`;
  });

  toggleAgency(agency: string) {
    const current = this.selectedAgencies();
    if (current.includes(agency)) {
      this.selectedAgencies.set(current.filter(a => a !== agency));
    } else {
      this.selectedAgencies.set([...current, agency]);
    }
  }

  toggleSelectAllAgencies() {
    if (this.isAllAgenciesSelected()) {
      this.selectedAgencies.set([]);
    } else {
      this.selectedAgencies.set([...this.availableAgencies()]);
    }
  }
}
