'use client';

import styled from 'styled-components';
import { Link } from '../../../utils/navigation';

export const Section = styled.section`
  padding-block: 1.5rem 3rem;
`;

export const Title = styled.h1`
  margin: 0 0 1.5rem;
  font-size: 1.5rem;
`;

export const Layout = styled.div`
  display: grid;
  gap: 1.5rem;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 320px;
    align-items: start;
  }
`;

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Summary = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};

  @media (min-width: 1024px) {
    position: sticky;
    top: 1rem;
  }
`;

export const SummaryTitle = styled.h2`
  margin: 0;
  font-size: 1.125rem;
`;

export const SummaryRow = styled.div<{ $strong?: boolean }>`
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-weight: ${({ $strong }) => ($strong ? 700 : 400)};
  color: ${({ theme, $strong }) => ($strong ? theme.colors.primary : theme.colors.text)};
`;

export const ClearButton = styled.button`
  padding: 0.6rem 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.danger};
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.danger};
  border-radius: ${({ theme }) => theme.radius.md};
`;

export const EmptyBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 3rem 1rem;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};
`;

export const ShopLink = styled(Link)`
  padding: 0.6rem 1.5rem;
  font-weight: 600;
  color: #ffffff;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 9999px;

  &:hover {
    background: ${({ theme }) => theme.colors.accentHover};
  }
`;