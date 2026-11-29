import React, { useState, useEffect } from 'react';
import { FiMonitor, FiSearch, FiZap, FiSettings, FiDatabase, FiTruck, FiDollarSign, FiActivity, FiEdit, FiTrash2, FiBriefcase } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';
import axios from 'axios';
import './style.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({ name: '', cnpj: '', email: '',  telefone: '', setor: '', description: '' });

  const [editingProject, setEditingProject] = useState(null);

  // Função para buscar projetos do backend
  useEffect(() => {
    axios.get('http://localhost:5000/projects')
      .then(response => setProjects(response.data))
      .catch(error => console.error('Erro ao buscar projetos:', error));
  }, []);
 
 
  // Função para lidar com mudanças nos campos de formulário
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProject(prevState => ({ ...prevState, [name]: value }));
  };

 
  // Função para adicionar um novo projeto
  const handleAddproject = () => {
    // Valida se o cnpj ja está cadastrado
    const apenasNumeros = (v) => v.replace(/\D/g, '');
    const jaExiste = projects.some(p => apenasNumeros(p.cnpj) === apenasNumeros(newProject.cnpj));
    if (jaExiste) { alert('Este CNPJ já está cadastrado.'); return; }
    
    axios.post('http://localhost:5000/projects', newProject)
      .then(response => {
        setProjects([...projects, { ...newProject, _id: response.data }]);
        setNewProject({ name: '', cnpj: '', email: '',  telefone: '', setor: '', description: '' });
        scrollToSection('projectList'); // Rola para a lista de projetos
      })
      .catch(error => {
        if (error.response?.status === 409) {
          alert('Este CNPJ já está cadastrado.');
        } else {
          console.error('Erro ao adicionar projeto:', error);
        }
      });
  };
 
  // Função para deletar um projeto
  const handleDeleteProject = (projectId) => {
    axios.delete(`http://localhost:5000/projects/${projectId}`)
      .then(response => { setProjects(projects.filter(project => project._id !== projectId));
      })
      .catch(error => console.error('Erro ao deletar projeto:', error));
  };

  // Função para iniciar a edição de um projeto
  const handleEditProject = (project) => {
    setEditingProject(project._id);
    setNewProject({ name: project.name, cnpj: project.cnpj, email: project.email, telefone: project.telefone, setor: project.setor, description: project.description });
    scrollToSection(`updateProject_${project._id}`); // Rola para o formulário de atualização
  };


  // Função para atualizar um projeto existente
  const handleUpdateProject = () => {
    axios.put(`http://localhost:5000/projects/${editingProject}`, newProject)
      .then(response => {
        setProjects(projects.map(project => ( project._id === editingProject ? { ...project,...newProject } : project )));
        setEditingProject(null);
        setNewProject({ name: '', cnpj: '', email: '',  telefone: '', setor: '', description: '' });
      })
      .catch(error => console.error('Erro ao atualizar projeto:', error));
  };

  // Função para rolar a tela para uma seção específica
  const scrollToSection = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };


// ----------- Extras -----------
  // Função para Deixar dinamico as seções
  const [secaoAtiva, setSecaoAtiva] = useState('parcerias');
    const abrirSecao = (secao) => {
      setSecaoAtiva(secao);
      // espera a seção renderizar antes de rolar
      setTimeout(() => {
        scrollToSection(secao === 'contato' ? 'addProject' : 'projectList');
      }, 0);
    };

  const [projetoModal, setProjetoModal] = useState(null);

  const setores = {
    'Tecnologia':  { icone: FiMonitor,    bg: '#e0ecff', cor: '#2563eb' },
    'Agronegócio': { icone: FaLeaf,       bg: '#dcfce7', cor: '#16a34a' },
    'Energia':     { icone: FiZap,        bg: '#fef9c3', cor: '#ca8a04' },
    'Indústria':   { icone: FiSettings,   bg: '#e5e7eb', cor: '#4b5563' },
    'Serviços':    { icone: FiDatabase,   bg: '#ede9fe', cor: '#7c3aed' },
    'Logística':   { icone: FiTruck,      bg: '#fee2e2', cor: '#dc2626' },
    'Finanças':  { icone: FiDollarSign, bg: '#fef9c3', cor: '#ca8a04' },
    'Saúde':       { icone: FiActivity,   bg: '#fee2e2', cor: '#dc2626' },
  };

  const setorInfo = (setor) => setores[setor] || { icone: FiBriefcase, bg: '#f3f4f6', cor: '#6b7280' };

  const fecharModal = () => {
    setProjetoModal(null);
    setEditingProject(null); // remova se o nome do seu setter for outro
  };


  //Função para buscar CNPJ na Brasil API
  const handleBuscarCnpj = () => {
    const cnpj = newProject.cnpj.replace(/\D/g, '');
    if (cnpj.length !== 14) { alert('Digite os 14 dígitos do CNPJ.'); return; }

    axios.get(`http://localhost:5000/cnpj/${cnpj}`)
      .then(response => {
        const { name, email, telefone } = response.data;
        setNewProject(prev => ({ ...prev, name, email, telefone }));
      })
      .catch(error => {
        if (error.response?.status === 404) {
          alert('CNPJ não encontrado. Preencha manualmente.');
        } else if (error.response?.status === 429) {
          alert('Muitas consultas. Tente novamente em instantes.');
        } else {
          alert('Não foi possível consultar o CNPJ agora.');
        }
      });
  };

  
// ------------------------------------HTML Section------------------------------------
  return (
    <div>
      {/* Menu superior */}
      <nav className="navbar">
        <span className="navbar-brand"><FiBriefcase /> DSantos Consultoria</span>

        <div className="navbar-links">
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</button>
          <a className="link-instagram" href="https://instagram.com/dsantoscontabilseguro" target="_blank" rel="noreferrer">Contato</a>
        </div>
      </nav>
      
      <section className="hero">
        <span className="hero-label">Assessoria contábil premium</span>
        <h1>Seja nosso cliente</h1>
        <p>
          Soluções contábeis sob medida para o crescimento do seu negócio.
          Descomplicamos a burocracia para você focar no que realmente importa.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => abrirSecao('contato')}>Cadastrar Empresa ➡️</button>
          <button className="btn-secondary" onClick={() => abrirSecao('parcerias')}>Ver nossas parcerias</button>
        </div>
      </section>
      
      {/* Seção de Lista de Projetos */}
      {secaoAtiva === 'parcerias' && (
        <section id="projectList" className="partners">
          <h2>Empresas Parceiras</h2>
          <p className="partners-subtitle">
            Conheça as empresas que confiam em nosso trabalho de excelência.
          </p>

          {projects.length === 0 ? (
            <p>Nenhum projeto foi adicionado ainda.</p>
          ) : (
            <div className="cards-grid">
              {projects.map((project) => {
                const Icone = setorInfo(project.setor).icone;
                return (
                  <div className="card" key={project._id}>
                    <div className="card-top">
                      <span className="card-icon" style={{ background: setorInfo(project.setor).bg, color: setorInfo(project.setor).cor }}>
                        <Icone />
                      </span>
                      <span className="card-tag">{project.setor}</span>
                    </div>
                    <h3>{project.name}</h3>
                    <p className="card-desc">{project.description}</p>
                    <button className="btn-secondary btn-small" onClick={() => setProjetoModal(project)}>
                      Ver Detalhes →
                    </button>
                  </div>
                );
              })}
                
            </div>
          )}
        </section>
      )}

      {/* Seção para Adicionar Nova Empresa */}
      {secaoAtiva === 'contato' && (
      <section id="addProject" className="form-section">
        <h2>Cadastrar Nova Empresa</h2>
        <p className="form-subtitle">Adicione sua empresa à nossa rede de parceiros.</p>

        <div className="form-card">
          <label>Nome da Empresa</label>
          <input type="text" name="name" value={newProject.name}
            onChange={handleInputChange} placeholder="Ex: Nova Tecnologia S.A." />

          <label>CNPJ</label>
          <div className="cnpj-row">
            <input type="text" name="cnpj" value={newProject.cnpj}
              onChange={handleInputChange} placeholder="00.000.000/0000-00" />
            <button type="button" className="btn-search" title="Buscar CNPJ" onClick={handleBuscarCnpj}>
              <FiSearch />
            </button>
          </div>

          <label>E-mail de contato</label>
          <input type="text" name="email" value={newProject.email}
            onChange={handleInputChange} placeholder="contato@empresa.com.br" />

          <label>Telefone</label>
          <input type="text" name="telefone" value={newProject.telefone}
            onChange={handleInputChange} placeholder="(00) 00000-0000" />

          <label>Setor de atuação</label>
          <select name="setor" value={newProject.setor} onChange={handleInputChange}>
            <option value="">Selecione o setor</option>
            <option value="Tecnologia">Tecnologia</option>
            <option value="Agronegócio">Agronegócio</option>
            <option value="Energia">Energia</option>
            <option value="Indústria">Indústria</option>
            <option value="Serviços">Serviços</option>
            <option value="Logística">Logística</option>
            <option value="Finanças">Finanças</option>
            <option value="Saúde">Saúde</option>
            <option value="Outros">Outros</option>
          </select>

          <label>Descrição</label>
          <textarea name="description" value={newProject.description}
            onChange={handleInputChange}
            placeholder="Descreva brevemente o foco da empresa e o que você busca com a parceria." />

          <button className="btn-primary" onClick={handleAddproject}>
            Enviar para aprovação
          </button>
        </div>
      </section>
      )}
      {/* ...seção de rodapé... */}
      <footer className="footer">
        <span>© 2026 DSantos Consultoria. Todos os direitos reservados.</span>

        <div className="footer-links">
          <a href="https://linkedin.com/in/rubem-junior-rj" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://instagram.com/dsantoscontabilseguro" target="_blank" rel="noreferrer">Instagram</a>
          <a href="mailto:juniorrubem50@gmail.com">E-mail</a>
        </div>
      </footer>

      {projetoModal && (
        <div className="modal-overlay" onClick={fecharModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="card-top">
              <span className="card-icon" style={{ background: setorInfo(projetoModal.setor).bg, color: setorInfo(projetoModal.setor).cor }}>
                {React.createElement(setorInfo(projetoModal.setor).icone)}
              </span>
              <span className="card-tag">{projetoModal.setor}</span>
            </div>

            <h2 className="modal-title">{projetoModal.name}</h2>
            <p className="card-desc">{projetoModal.description}</p>

            <h4>Dados Cadastrais:</h4>
            {(() => {
              const editando = editingProject === projetoModal._id;
              const campos = [
                ['name', 'Nome Fantasia'],
                ['cnpj', 'CNPJ'],
                ['email', 'Email'],
                ['telefone', 'Telefone'],
                ['setor', 'Setor de Atuação'],
                ['description', 'Descrição'],
              ];
              return campos.map(([campo, rotulo]) => (
                <div className="modal-row" key={campo}>
                  <label>{rotulo}:</label>
                  {editando ? (
                    campo === 'description' ? (
                      <textarea name={campo} value={newProject[campo]} onChange={handleInputChange} />
                    ) : campo === 'setor' ? (
                      <select name="setor" value={newProject.setor} onChange={handleInputChange}>
                        <option value="">Selecione o setor</option>
                        {Object.keys(setores).map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    ) : (
                      <input type="text" name={campo} value={newProject[campo]} onChange={handleInputChange} />
                    )
                  ) : (
                    <div className="modal-value">{projetoModal[campo]}</div>
                  )}
                </div>
              ));
            })()}

            {editingProject === projetoModal._id && (
              <button
                className="btn-primary"
                onClick={async () => { await handleUpdateProject(); fecharModal(); }}
              >
                Salvar Alterações
              </button>
            )}

            <div className="modal-actions">
              <button title="Editar" onClick={() => handleEditProject(projetoModal)}><FiEdit /></button>
              <button
                title="Deletar"
                onClick={async () => {
                  if (window.confirm(`Deseja realmente deletar "${projetoModal.name}"?`)) {
                    await handleDeleteProject(projetoModal._id);
                    fecharModal();
                  }
                }}
              >
                <FiTrash2 />
              </button>
            </div>
          </div>
        </div>
      )}    


    </div>
  );
}
export default App;





