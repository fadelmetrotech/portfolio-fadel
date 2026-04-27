'use client';

import { styled } from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  justify-content: space-between;
  gap: 2.5rem;
  padding-block: clamp(2.5em, 12vw, 20em) clamp(3em, 14vh, 16em);
  padding-inline: clamp(1rem, 4vw, 8em);

  @media screen and (min-width: ${({ theme }) => theme?.breakpoints?.lg}) {
    flex-wrap: revert;
    padding-block: clamp(4em, 12vw, 20em) clamp(5em, 14vh, 16em);
    padding-inline: clamp(2.5em, 4vw, 8em);
  }
`;

export const Title = styled.h4`
  font-size: clamp(1.4rem, 3.5vw, 5em);
  line-height: 1.35;
  font-weight: 500;
`;
