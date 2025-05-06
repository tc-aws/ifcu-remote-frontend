import { Save } from "@mui/icons-material";
import { Box } from "@mui/material";
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import * as yup from "yup";
import {
  FormContainer,
  FormLayout,
  FormName,
  FormRow,
  HFlex,
  InputField,
  PageLayout,
  ResponsiveButton,
  ToolBar,
  UserCardInline,
} from "../../components";
import { getUser, mapUsers, navTo, parseDate, postReq2 } from "../../utils";
import { setPageAlert } from "../../state/pageAlertSlice";
import { USER_ROLE } from "../../config";

export const ViewMatch: React.FC = () => {
  const dispatch = useDispatch();
  const { tournamentId } = useParams();
  const [tournament, setTournament] = useState<any>({});

  const user = getUser();

  const formik = useFormik({
    initialValues: {
      videoUrl: "",
    },
    validationSchema: yup.object({
      videoUrl: yup
        .string()
        .matches(
          /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,6}(:[0-9]{1,5})?(\/.*)?$/i,
          "URL is not valid"
        ),
    }),
    onSubmit: async (values) => {
      const { videoUrl } = values;
      await handleSave(videoUrl);
    },
  });

  const handleGet = async () => {
    await postReq2(
      {
        path: "/tournament/get/match-top-deck",
        data: {
          tournamentId,
        },
      },
      dispatch
    ).then(async (res) => {
      setTournament(res.data);
      await formik.setFieldValue("videoUrl", res.data.topDeck.videoUrl);
    });
  };

  const handleSave = async (videoUrl: string) => {
    await postReq2(
      {
        path: "/tournament/update-topdeck",
        data: {
          tournamentId,
          videoUrl,
        },
      },
      dispatch
    ).then(() => {
      dispatch(setPageAlert({ severity: "success", text: "UPDATED" }));
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      await handleGet();
    };

    fetchData();
  }, []);

  return (
    <PageLayout>
      <FormLayout>
        <FormContainer>
          <ToolBar text={<b>TOURNAMENT</b>} />
          <FormRow>
            <Box className="w-full">
              <HFlex
                justifyContent={"center"}
                onClick={() => navTo(`/tournament/${tournamentId}`, true)}
              >
                <Box>{`${tournament.tournamentName} [${
                  tournament.eventFormat
                }] on ${parseDate(tournament.tournamentDate)}`}</Box>
              </HFlex>
              <HFlex
                spacing={2}
                justifyContent={"center"}
                paddingTop={4}
                paddingBottom={2}
              >
                <UserCardInline
                  reversed
                  user={mapUsers(
                    tournament?.usersInfo,
                    tournament?.topDeck?.players[0].username
                  )}
                />
                <Box>VS</Box>
                <UserCardInline
                  user={mapUsers(
                    tournament?.usersInfo,
                    tournament?.topDeck?.players[1].username
                  )}
                />
              </HFlex>
            </Box>
          </FormRow>
        </FormContainer>

        <FormContainer>
          <ToolBar text={<b>VIDEO PLAYBACK</b>}>
            {user.is(USER_ROLE.MERCHANT) && (
              <ResponsiveButton
                text="SAVE"
                icon={<Save />}
                onClick={() => {
                  formik.handleSubmit();
                }}
              />
            )}
          </ToolBar>

          {user.is(USER_ROLE.MERCHANT) && (
            <FormRow>
              <FormName>VIDEO URL</FormName>
              <InputField
                id="videoUrl"
                name="videoUrl"
                placeholder="https://www.youtube.com/watch?v=fFKs1AMEZS4"
                value={formik.values.videoUrl}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.videoUrl && Boolean(formik.errors.videoUrl)
                }
                helperText={formik.touched.videoUrl && formik.errors.videoUrl}
              />
            </FormRow>
          )}

          <FormRow>
            <Box className="relative w-full pt-[60%]">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={tournament?.topDeck?.videoUrl}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </Box>
          </FormRow>
        </FormContainer>
      </FormLayout>
    </PageLayout>
  );
};
