import styled from 'styled-components'

export const ButtonContainer = styled.button`
    padding: 20px;
    border: none;
    border-radius: 20px;
    background-color: #57579c;
    color: white;

    font-size: 24px;
    font-family: 'Roboto', sans-serif;
    font-weight: 700;

    flex: 1;

    &:hover {
        opacity: 0.6;
        cursor: pointer;
    }
`