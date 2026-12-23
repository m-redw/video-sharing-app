import React from "react";
import styled from "styled-components";

const Container = styled.div`
  display: flex;
  gap: 10px;
  margin: 30px 0px;
`;

const Avatar = styled.img`
  min-width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #999;
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Name = styled.span`
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
`;
const Date = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: ${({ theme }) => theme.textSoft};
  margin-left: 5px;
`;
const Text = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.text};
`;

const Comment = () => {
  return (
    <Container>
      <Avatar />
      <Details>
        <Name>
          Test Channel <Date>1 day ago</Date>
        </Name>

        <Text>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla quas
          magni quisquam quo qui, obcaecati cumque necessitatibus molestiae, non
          laudantium repellat beatae mollitia nobis inventore laboriosam, esse
          vero saepe explicabo?
        </Text>
      </Details>
    </Container>
  );
};

export default Comment;
