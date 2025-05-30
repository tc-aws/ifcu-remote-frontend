import { Box, Button } from "@mui/material";
import { postReq2 } from "../../utils";

export const ControlPage: React.FC = () => {
  const handleAlarm = async() => {
    await postReq2(){}
  };

  return (
    <Box>
      <Button onClick={handleAlarm}>手動警告</Button>
    </Box>
  );
};
