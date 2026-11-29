import styled from 'styled-components';

const Wrapper = styled.div`
  @media (max-width: 1150px) {
    display: flex;
  }
`;

export const ImageWrapper = styled.div`
  img {
    display: block;
    width: 130px;
    margin-bottom: 11px;

    @media (max-width: 1150px) {
      margin-bottom: auto;
      width: 100px;
    }
  }
`;

export const Text = styled.div`
  @media (max-width: 1150px) {
    padding: 5px 0;
    margin-left: 12px;
  }
`;

type Props = {
  src: string;
  description?: string;
};

export const AsidePicture = (props: Props) => (
  <Wrapper>
    <a href={props.src}>
      <ImageWrapper>
        <img src={props.src} alt={props.description} />
      </ImageWrapper>
    </a>

    <Text>
      <em>{props.description}</em>
    </Text>
  </Wrapper>
);
