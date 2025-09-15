import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import NavDropdown from 'react-bootstrap/NavDropdown'
import { NavLink } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { getCategories } from '../lib/api'
import CartWidget from './CartWidget'

function NavBar() {
  const [cats, setCats] = useState([])

  useEffect(() => {
    let cancel = false
    getCategories().then((res) => { if (!cancel) setCats(res) })
    return () => { cancel = true }
  }, [])

  // Orden alfabético por nombre
  const sortedCats = useMemo(
    () => [...cats].sort((a, b) => a.name.localeCompare(b.name)),
    [cats]
  )

  return (
    <Navbar expand="lg" fixed="top" bg="white" className="border-bottom shadow-sm">
      <Container>
        <Navbar.Brand as={NavLink} to="/">Tienda de entrega XD</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} end to="/">Todo</Nav.Link>

            <NavDropdown title="Categorías" id="categories-dropdown">
              {sortedCats.map(c => (
                <NavDropdown.Item
                  key={c.slug}
                  as={NavLink}
                  to={`/category/${c.slug}`}
                >
                  {c.name}
                </NavDropdown.Item>
              ))}
            </NavDropdown>
          </Nav>

          <CartWidget />
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavBar
