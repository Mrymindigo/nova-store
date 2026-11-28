'use client';

import styled from 'styled-components';
import { Link } from '../../utils/navigation';


const TEXT = '#e2e8f0';
const MUTED = '#94a3b8';

export const FooterBar = styled.footer`
  margin-top: 2rem;
  padding-block: 2.5rem 1.5rem;
  color: ${TEXT};
  background: ${({ theme }) => theme.colors.footer};
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;

  @media (min-width: 768px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: 1.2fr 1fr 1fr 1.4fr;
  }
`;

export const Brand = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const BrandName = styled.p`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0;
  font-size: 1.5rem;
  font-weight: 800;

  svg {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const Muted = styled.p`
  margin: 0;
  font-size: 0.875rem;
  color: ${MUTED};
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

export const ColumnTitle = styled.h2`
  margin: 0;
  font-size: 1rem;
`;

export const PlainList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.875rem;
  color: ${MUTED};
`;

export const FooterLink = styled(Link)`
  color: ${TEXT};

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

export const SocialList = styled.ul`
  display: flex;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const SocialLink = styled.a`
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  color: ${TEXT};
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

export const Bottom = styled.p`
  margin: 2rem 0 0;
  padding-top: 1rem;
  font-size: 0.8125rem;
  text-align: center;
  color: ${MUTED};
  border-top: 1px solid rgba(255, 255, 255, 0.12);
`;