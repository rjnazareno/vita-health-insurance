import './MemberTable.css';

function MemberTable({ members, onEdit, onDelete }) {
  if (members.length === 0) {
    return (
      <div className="no-records">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p>No member records found</p>
        <span>Add a new member to get started</span>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="member-table">
        <thead>
          <tr>
            <th>Insurance ID</th>
            <th>Full Name</th>
            <th>Birthdate</th>
            <th>Age</th>
            <th>Sex</th>
            <th>Contact No.</th>
            <th>Email</th>
            <th>Plan</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.insuranceId}>
              <td><span className="id-badge">{member.insuranceId}</span></td>
              <td className="name-cell">{`${member.lastName}, ${member.firstName} ${member.middleName}`}</td>
              <td>{member.birthdate}</td>
              <td>{member.age}</td>
              <td>{member.sex}</td>
              <td>{member.contactNo}</td>
              <td>{member.email}</td>
              <td>
                <span className={`plan-badge ${member.membershipPlan.toLowerCase()}`}>
                  {member.membershipPlan}
                </span>
              </td>
              <td>
                <div className="action-buttons">
                  <button className="btn-icon btn-edit" onClick={() => onEdit(member)} title="Edit">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                  </button>
                  <button className="btn-icon btn-delete" onClick={() => onDelete(member.insuranceId)} title="Delete">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MemberTable;
