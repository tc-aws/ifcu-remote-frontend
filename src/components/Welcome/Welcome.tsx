import { Box, Button, Stack } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import styled from "styled-components";
import * as yup from "yup";
import { GameCard, HeaderWelcome, ServiceCard } from "../../components";
import { setPageAlert } from "../../state/pageAlertSlice";
import { postReq2 } from "../../utils";
import { DisplayBlock, FirstPage } from "./";

export const Welcome: React.FC = () => {
  const dispatch = useDispatch();

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };

  useEffect(() => {
    AOS.init();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const serviceCards = (
    <Stack direction={windowWidth < 700 ? "column" : "row"} spacing={4}>
      <ServiceCard
        title={"卡牌遊戲批發"}
        text={
          "為店家提供最新、最受歡迎 的卡牌遊戲，包括 Star Wars Unlimited、 KeyForge、Altered 等。"
        }
        windowWidth={windowWidth}
      />
      <ServiceCard
        title={"卡牌週邊供應"}
        text={
          "提供優質卡牌週邊商品，包括卡套、牌盒、卡墊等，滿足玩家的全面需求，提升購物體驗。"
        }
        windowWidth={windowWidth}
      />
      <ServiceCard
        title={"賽事支援"}
        text={"提供新手教學、賽事套件及推廣工具，幫助建立穩定的社群活動。"}
        windowWidth={windowWidth}
      />
      <ServiceCard
        title={"市場推廣"}
        text={
          "協助店家制定推廣策略，提供促銷方案及宣傳支持，助力提升銷售效益，打造良好的品牌形象與市場競爭力。"
        }
        windowWidth={windowWidth}
      />
    </Stack>
  );

  const gameCards = (
    <Stack direction={windowWidth < 700 ? "column" : "row"} spacing={8}>
      <GameCard src={"/images/game-keyforge.png"} />
      <GameCard src={"/images/game-sw-black.png"} />
      <GameCard src={"/images/game-altered.png"} />
    </Stack>
  );

  const formik = useFormik({
    initialValues: { name: "", phone: "", email: "", message: "" },
    validationSchema: yup.object({
      name: yup.string().required("Name is required"),
      phone: yup
        .string()
        .matches(/^[0-9]+$/, { message: "Phone must be a number" })
        .min(8, "Phone should be of 8 digit length"),
      email: yup
        .string()
        .email("Please enter a valid email")
        .required("Email is required"),
      message: yup.string().required("Message is required"),
    }),
    onSubmit: async (values) => {
      handleSendMessage(values);
    },
  });

  const handleSendMessage = async (values: any) => {
    const { name, phone, email, message } = values;
    await postReq2(
      {
        path: "/email/send/message",
        data: { name, phone, email, message },
      },
      dispatch
    ).then(() => {
      dispatch(
        setPageAlert({
          severity: "success",
          text: "Successfully send the message",
        })
      );
    });
  };

  return (
    <>
      <StyledPageContainer>
        <Box sx={{ width: "100%" }}>
          <HeaderWelcome />
          <FirstPage windowWidth={windowWidth} />

          <div data-aos="fade-up">
            <DisplayBlock
              windowWidth={windowWidth}
              titleEng="Our Services"
              titleChi="我們的服務"
            >
              <Box>{serviceCards}</Box>
            </DisplayBlock>
          </div>

          <div data-aos="fade-up">
            <DisplayBlock
              windowWidth={windowWidth}
              titleEng="Our Games"
              titleChi="我們的遊戲"
              backgroundColor="#fff"
            >
              <Box style={{ marginTop: "3rem" }}>{gameCards}</Box>
            </DisplayBlock>
          </div>

          <div data-aos="fade-up" id="contact-us">
            <DisplayBlock
              windowWidth={windowWidth}
              titleEng="Contact Us"
              titleChi="聯繫我們"
            >
              <Box className="form" padding={windowWidth < 700 ? "0" : ""}>
                <Box className="field">
                  <Box className="label">NAME 姓名：</Box>
                  <input
                    className="input"
                    name="name"
                    placeholder="Enter your name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.errors.name && formik.touched.name && (
                    <Box className="error">{formik.errors.name}</Box>
                  )}
                </Box>

                <Box className="field">
                  <Box className="label">PHONE 聯絡電話：</Box>
                  <input
                    className="input"
                    name="phone"
                    placeholder="Enter your phone number (optional)"
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.errors.phone && formik.touched.phone && (
                    <Box className="error">{formik.errors.phone}</Box>
                  )}
                </Box>

                <Box className="field">
                  <Box className="label">EMAIL 電子郵件：</Box>
                  <input
                    className="input"
                    name="email"
                    placeholder="Enter your email address"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.errors.email && formik.touched.email && (
                    <Box className="error">{formik.errors.email}</Box>
                  )}
                </Box>

                <Box className="field">
                  <Box className="label">MESSAGE 留言內容：</Box>
                  <textarea
                    className="textarea"
                    name="message"
                    placeholder="Enter your message"
                    value={formik.values.message}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                  />
                  {formik.errors.message && formik.touched.message && (
                    <Box className="error">{formik.errors.message}</Box>
                  )}
                </Box>

                <Button
                  variant="contained"
                  onClick={() => {
                    formik.handleSubmit();
                  }}
                >
                  Submit
                </Button>
              </Box>
            </DisplayBlock>
          </div>
        </Box>
      </StyledPageContainer>
    </>
  );
};

const StyledPageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;

  .form {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;

    .field {
      margin-bottom: 1rem;
      width: 100%;
    }

    .label {
      color: #333;
    }

    .input,
    .textarea {
      outline: none;
      border: none;
      border-radius: 0;
      background-color: #333;
      color: white;
      padding: 0.8rem;
      width: 100%;
      margin: 0.3rem 0;
      resize: none;
    }

    .textarea {
      height: 100px;
    }

    .error {
      color: #ff4b4b;
    }
  }
`;
