
function B8() {
  const styles = {
    container: {
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse' as const,
      borderRadius: '8px',
      overflow: 'hidden',
      boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
    },
    thead: {
      backgroundColor: '#f5f8fa',
    },
    th: {
      padding: '12px',
      textAlign: 'left' as const,
      borderBottom: '1px solid #ddd',
      fontWeight: 'bold' as const,
    },
    td: {
      padding: '12px',
      borderBottom: '1px solid #eee',
    },
    actions: {
      display: 'flex',
      gap: '8px',
    },
    editBtn: {
      backgroundColor: '#f1f1f1',
      border: 'none',
      padding: '6px 12px',
      cursor: 'pointer',
    },
    deleteBtn: {
      backgroundColor: '#ff4d4f',
      color: '#fff',
      border: 'none',
      padding: '6px 12px',
      cursor: 'pointer',
    },
  };

  function ActionButtons() {
    return (
      <div style={styles.actions}>
        <button style={styles.editBtn}>Sửa</button>
        <button style={styles.deleteBtn}>Xóa</button>
      </div>
    );
  }

  function TableRow(props: {
    stt: number;
    name: string;
    dob: string;
    gender: string;
    address: string;
  }) {
    return (
      <tr>
        <td style={styles.td}>{props.stt}</td>
        <td style={styles.td}>{props.name}</td>
        <td style={styles.td}>{props.dob}</td>
        <td style={styles.td}>{props.gender}</td>
        <td style={styles.td}>{props.address}</td>
        <td style={styles.td}>
          <ActionButtons />
        </td>
      </tr>
    );
  }

  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead style={styles.thead}>
          <tr>
            <th style={styles.th}>STT</th>
            <th style={styles.th}>Họ và tên</th>
            <th style={styles.th}>Ngày sinh</th>
            <th style={styles.th}>Giới tính</th>
            <th style={styles.th}>Địa chỉ</th>
            <th style={styles.th}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          <TableRow
            stt={1}
            name="Malcolm Lockyer"
            dob="21/03/1961"
            gender="Nam"
            address="New york"
          />
          <TableRow
            stt={2}
            name="Maria"
            dob="11/02/1990"
            gender="Nữ"
            address="London"
          />
        </tbody>
      </table>
    </div>
  );
}

export default B8;
