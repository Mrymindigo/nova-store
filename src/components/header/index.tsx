import Container from '../../shared/container';
import ShoppingCart from './shoppingCart';
import MobileMenu from './mobileMenu';
import Navbar from './navbar';
import SearchBox from './searchBox';
import ThemeToggle from './themeToggle';
import LanguageSwitch from './langSwitch';
import { HiMiniShoppingBag } from "react-icons/hi2";
import { HeaderBar, Row, Start, Actions, DesktopOnly, Logo, LogoIcon, LogoText } from './style';

export default function Header() {
  return (
    <HeaderBar>
      <Container>
        <Row>
          <Start>
            <MobileMenu />
            <Logo href="/">
              <LogoIcon>
                <HiMiniShoppingBag />
              </LogoIcon>
              <LogoText>
                NOVA
              </LogoText>
            </Logo>
          </Start>
          <Navbar />
          <Actions>
            <DesktopOnly>
              <SearchBox />
              <LanguageSwitch />
            </DesktopOnly>
            <ThemeToggle />
            <ShoppingCart />
          </Actions>
        </Row>
      </Container>
    </HeaderBar>
  );
}
