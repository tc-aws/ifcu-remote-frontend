import { Launch, PowerSettingsNew } from "@mui/icons-material";
import { Box } from "@mui/material";
import React from "react";
import {
  FormContainer,
  FormLayout,
  FormName,
  FormRow,
  PageLayout,
  ResponsiveButton,
  ToolBar,
} from "../../components";
import { getUser, handleLogout, navTo } from "../../utils";

export const Account: React.FC = () => {
  const user = getUser();

  return (
    <PageLayout>
      <FormLayout>
        <FormContainer>
          <ToolBar text={user.username}>
            <ResponsiveButton
              text="SEE MY PROFILE"
              icon={<Launch />}
              onClick={() => {
                navTo(`/user/profile/${user.username}`, true);
              }}
            />
            <ResponsiveButton
              text="LOGOUT"
              icon={<PowerSettingsNew />}
              color="warning"
              onClick={handleLogout}
            />
          </ToolBar>
        </FormContainer>

        <FormContainer>
          <FormRow>
            <Box onClick={() => navTo("/user/edit/profile")}>
              <FormName>ACCOUNT SETTING</FormName>
            </Box>
          </FormRow>
        </FormContainer>
      </FormLayout>
    </PageLayout>
  );
};
