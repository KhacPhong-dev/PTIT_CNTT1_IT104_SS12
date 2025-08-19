function B7() {
  const styles = {
    container: {
      display: 'flex',
      flexDirection: 'column' as const,
      height: '100vh',
    },
    header: {
      backgroundColor: '#cfd8e0',
      textAlign: 'center' as const,
      padding: '10px',
    },
    navbar: {
      backgroundColor: '#999fa8',
      textAlign: 'center' as const,
      padding: '10px',
    },
    body: {
      display: 'grid',
      gridTemplateColumns: '1fr 3fr 1.5fr',
      flex: 1,
    },
    menu: {
      backgroundColor: '#0aaa42',
      color: 'white',
      padding: '10px',
    },
    main: {
      backgroundColor: '#ffeeee',
      padding: '10px',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '10px',
    },
    cart: {
      backgroundColor: 'white',
      border: '1px solid #ccc',
      textAlign: 'center' as const,
      padding: '20px',
    },
    article: {
      backgroundColor: '#90c5fd',
      padding: '10px',
    },
  };

  function Header() {
    return <div style={styles.header}>Header</div>;
  }

  function Navbar() {
    return <div style={styles.navbar}>Navigation</div>;
  }

  function Menu() {
    return <div style={styles.menu}>Menu</div>;
  }

  function Article() {
    return <div style={styles.article}>Article</div>;
  }

  function Cart() {
    return <div style={styles.cart}>Cart</div>;
  }

  function Main() {
    const carts = Array.from({ length: 12 }, (_, index) => <Cart key={index} />);
    return <div style={styles.main}>{carts}</div>;
  }

  return (
    <div style={styles.container}>
      <Header />
      <Navbar />
      <div style={styles.body}>
        <Menu />
        <Main />
        <Article />
      </div>
    </div>
  );
}

export default B7;