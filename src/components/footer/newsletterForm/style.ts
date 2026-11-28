'use client';

import styled from 'styled-components';

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

export const HiddenLabel = styled.label`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
`;

export const Input = styled.input<{ $invalid: boolean }>`
  flex: 1;
  min-width: 180px;
  padding: 0.6rem 0.875rem;
  color: #0f1f3d;
  background: #ffffff;
  border: 1px solid ${({ $invalid }) => ($invalid ? '#f87171' : 'transparent')};
  border-radius: ${({ theme }) => theme.radius.md};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
  }
`;

export const SubmitButton = styled.button`
  padding: 0.6rem 1.25rem;
  font-weight: 600;
  color: #ffffff;
  background: ${({ theme }) => theme.colors.accent};
  border: none;
  border-radius: ${({ theme }) => theme.radius.md};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.accentHover};
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const FieldError = styled.span`
  font-size: 0.8125rem;
  color: #fca5a5;
`;

export const StatusMessage = styled.p<{ $error?: boolean }>`
  margin: 0;
  font-size: 0.875rem;
  color: ${({ $error }) => ($error ? '#fca5a5' : '#4ade80')};
`;