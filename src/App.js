import { useState } from 'react';
import './App.css';
import MemberForm from './components/MemberForm';
import MemberTable from './components/MemberTable';
import SearchBar from './components/SearchBar';
import logo from './logo.png';
import doctorImage from './doctor.png';

function App() {
  const [members, setMembers] = useState([]);
  const [editingMember, setEditingMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  const generateId = () => {
    return 'INS' + Date.now() + Math.floor(Math.random() * 1000);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: '' });
    }, 3000);
  };

  const addMember = (memberData) => {
    const newMember = {
      ...memberData,
      insuranceId: generateId()
    };
    setMembers([...members, newMember]);
    showNotification('Member successfully added!', 'success');
  };

  const updateMember = (memberData) => {
    setMembers(members.map(member => 
      member.insuranceId === memberData.insuranceId ? memberData : member
    ));
    setEditingMember(null);
    showNotification('Member successfully updated!', 'success');
  };

  const deleteMember = (insuranceId) => {
    if (window.confirm('Are you sure you want to delete this member record?')) {
      setMembers(members.filter(member => member.insuranceId !== insuranceId));
      showNotification('Member successfully deleted!', 'success');
    }
  };

  const editMember = (member) => {
    setEditingMember(member);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingMember(null);
  };

  const filteredMembers = members.filter(member =>
    member.insuranceId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      {notification.show && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}
      
      <header className="App-header">
        <img src={logo} alt="VITA Health Insurance" className="logo" />
        <div className="header-content">
          <h1>VITA Health Insurance Company</h1>
          <p className="subtitle">Member Management System</p>
        </div>
        <img src={doctorImage} alt="Healthcare Professional" className="header-image" />
      </header>

      <div className="main-container">
        <div className="form-section">
          <MemberForm
            onSubmit={editingMember ? updateMember : addMember}
            editingMember={editingMember}
            onCancel={cancelEdit}
          />
        </div>

        <div className="table-section">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            totalRecords={members.length}
          />
          
          <MemberTable
            members={filteredMembers}
            onEdit={editMember}
            onDelete={deleteMember}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
