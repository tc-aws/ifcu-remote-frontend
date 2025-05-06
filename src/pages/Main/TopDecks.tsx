import { KeyboardTab } from "@mui/icons-material";
import React from "react";
import {
  FormContainer,
  FormLayout,
  FormTitle,
  PageLayout,
  ResponsiveButton,
  ToolBar,
} from "../../components";
import { USER_ROLE } from "../../config";
import { getUser, navTo } from "../../utils";

export const TopDecks: React.FC = () => {
  const user = getUser();
  const isMerchant = user.is(USER_ROLE.MERCHANT);

  return (
    <PageLayout>
      <FormLayout>
        <FormContainer>
          <FormTitle>TOP DECKS</FormTitle>
        </FormContainer>
        {isMerchant && (
          <FormContainer>
            <ToolBar text="MANAGE TOP DECK">
              <ResponsiveButton
                text="MANAGE"
                icon={<KeyboardTab />}
                onClick={() => navTo("/manage/top-deck", true)}
              />
            </ToolBar>
          </FormContainer>
        )}
      </FormLayout>
    </PageLayout>
  );
};
