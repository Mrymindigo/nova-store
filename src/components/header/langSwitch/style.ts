'use client';

import styled from 'styled-components';
import { Link } from '../../../utils/navigation';

export const SwitchLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  height: 40px;
  padding-inline: 0.875rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 9999px;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;