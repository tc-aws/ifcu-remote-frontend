import { ContentCopy, QrCodeScanner, WhatsApp } from "@mui/icons-material";
import { Box, Divider, IconButton, Stack, Tooltip } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import React from "react";
import QRCode from "react-qr-code";
import { useDispatch } from "react-redux";
import {
  FormContent,
  FormName,
  FormRow,
  HFlex,
  InputField,
  SelectField,
} from "../../../components";
import { VIEW_MODE } from "../../../config";
import { setPageDialog } from "../../../state/pageDialogSlice";

type TournamentInfoProps = {
  formikTournament: any;
  tournamentStarted: boolean;
  viewMode: VIEW_MODE;
};

export const TournamentInfo: React.FC<TournamentInfoProps> = (props) => {
  const dispatch = useDispatch();

  const { formikTournament, tournamentStarted, viewMode } = props;

  const disabled = tournamentStarted || viewMode === VIEW_MODE.VIEW_ONLY;

  return (
    <>
      <Stack
        width={"100%"}
        justifyContent={"center"}
        divider={
          <Divider
            orientation="horizontal"
            flexItem
            sx={{ borderBottomColor: "#eee", borderBottomWidth: "2px" }}
          />
        }
      >
        <FormRow>
          <FormName>TOURNAMENT NAME</FormName>
          <InputField
            disabled={disabled}
            id="tournamentName"
            name="tournamentName"
            value={formikTournament.values.tournamentName}
            onChange={formikTournament.handleChange}
            onBlur={formikTournament.handleBlur}
            error={
              formikTournament.touched.tournamentName &&
              Boolean(formikTournament.errors.tournamentName)
            }
            helperText={
              formikTournament.touched.tournamentName &&
              formikTournament.errors.tournamentName
            }
          />
        </FormRow>

        <FormRow>
          <FormName>TOURNAMENT DATE</FormName>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              sx={{
                ".MuiOutlinedInput-input": { padding: "0.5rem 14px" },
              }}
              disabled={disabled}
              format="DD/MM/YYYY"
              name="tournamentDate"
              slotProps={{ textField: { fullWidth: true } }}
              value={formikTournament.values.tournamentDate}
              onChange={async (date) => {
                await formikTournament.setFieldValue("tournamentDate", date);
              }}
            />
          </LocalizationProvider>
        </FormRow>

        <FormRow>
          <FormName>GAME</FormName>
          <InputField disabled value={formikTournament.values.gameName} />
        </FormRow>

        <FormRow>
          <FormName>EVENT FORMAT</FormName>
          <SelectField
            name="eventFormat"
            disabled={disabled}
            value={formikTournament.values.eventFormat}
            onChange={async (event) => {
              await formikTournament.setFieldValue(
                "eventFormat",
                event.target.value
              );
            }}
            options={formikTournament.values.eventFormatOptions}
            autoWidth={false}
            multiple={false}
            native={false}
          ></SelectField>
        </FormRow>

        {!tournamentStarted ? (
          <FormRow>
            <FormName>SHARE & JOIN</FormName>
            <FormContent>
              <HFlex>
                <InputField
                  disabled={true}
                  value={`http://${window.location.hostname}/tournament/${formikTournament.values.tournamentId}`}
                />

                <Tooltip title="Copy URL">
                  <IconButton
                    color="primary"
                    onClick={() => {
                      navigator.clipboard.writeText(
                        `http://${window.location.hostname}/tournament/${formikTournament.values.tournamentId}`
                      );
                    }}
                  >
                    <ContentCopy />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Share to WhatsApp">
                  <IconButton color="primary">
                    <WhatsApp />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Open QR Code">
                  <IconButton
                    color="primary"
                    onClick={() => {
                      dispatch(
                        setPageDialog({
                          title: "SHARE QR CODE",
                          content: (
                            <QRCode
                              style={{
                                height: "auto",
                                maxWidth: "150%",
                                width: "300px",
                              }}
                              value={`http://${window.location.hostname}/tournament/${formikTournament.values.tournamentId}`}
                            />
                          ),
                        })
                      );
                    }}
                  >
                    <QrCodeScanner />
                  </IconButton>
                </Tooltip>
              </HFlex>
            </FormContent>
          </FormRow>
        ) : (
          <Box className="w-full flex justify-center mt-4">
            THE GAME HAS STARTED
          </Box>
        )}
      </Stack>
    </>
  );
};
