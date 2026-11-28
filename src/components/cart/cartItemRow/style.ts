'use client';

import styled from 'styled-components';
import Image from 'next/image';

export const Row = styled.article`
  display: grid;
  grid-template-columns: 72px 1fr auto;
  grid-template-areas:
    'image info remove'
    'image qty total';
  align-items: center;
  gap: 0.5rem 1rem;
  padding: 0.75rem;
  background: ${({ theme }) => theme.colors.secondary};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.lg};

  @media (min-width: 768px) {
    grid-template-columns: 88px 1fr auto 120px auto;
    grid-template-areas: 'image info qty total remove';
    padding: 1rem;
  }
`;

export const ImageBox = styled.div`
  grid-area: image;
  position: relative;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
`;

export const ProductImage = styled(Image)`
  padding: 0.5rem;
  object-fit: contain;
`;

export const Info = styled.div`
  grid-area: info;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
`;

export const Title = styled.h2`
  margin: 0;
  font-size: 0.9375rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const UnitPrice = styled.p`
  margin: 0;
  font-size: 0.8125rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const Quantity = styled.div`
  grid-area: qty;
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
`;

export const QuantityButton = styled.button`
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  color: ${({ theme }) => theme.colors.text};
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.sm};

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.accent};
  }

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;

export const QuantityValue = styled.span`
  min-width: 2ch;
  text-align: center;
  font-weight: 600;
`;

export const LineTotal = styled.p`
  grid-area: total;
  justify-self: end;
  margin: 0;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

export const RemoveButton = styled.button`
  grid-area: remove;
  justify-self: end;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  color: ${({ theme }) => theme.colors.danger};
  background: transparent;
  border: none;
  border-radius: 50%;

  &:hover {
    background: ${({ theme }) => theme.colors.background};
  }
`;