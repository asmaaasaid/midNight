import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

const NavComponent = ({search ,  onLanguageChange}) => {
  const onSearch = (query)=>{
    search(query);
  }
  return (
    <Navbar expand="lg" className="nav-color">
      <Container fluid>
        <Navbar.Brand className="text-color text-center text-logo">
          <h3 className="text-uppercase">m.n</h3>
          <h5 className="text-capitalize">midnight</h5>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Form className=" w-50 mx-auto">
            <Form.Control
              type="search"
              placeholder="Search"
              className="border-0"
              aria-label="Search"
              onChange={(e) => {
                onSearch(e.target.value);
              }}
            />
          </Form>
          <Nav className="mx-auto">
            <NavDropdown
              className="badge text-bg-light fw-normal fs-6 py-1"
              title="Language"
              id="basic-nav-dropdown"
            >
              <NavDropdown.Item >
                <button
                  className="btn"
                  data-dropdown-lang="ar"
                  onClick={(e) => {
                    onLanguageChange(
                      e.target.getAttribute("data-dropdown-lang")
                    );
                  }}
                >
                  Arabic
                </button> 
              </NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item >
                <button
                  className="btn"
                  data-dropdown-lang="en-US"
                  onClick={(e) => {
                    onLanguageChange(
                      e.target.getAttribute("data-dropdown-lang")
                    );
                  }}
                >
                  English
                </button>
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavComponent