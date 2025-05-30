import { Box, Button } from "@mui/material";
import { postReq2 } from "../../utils";
import { useDispatch } from "react-redux";

export const ControlPage: React.FC = () => {
  const dispatch = useDispatch();

  const handleAlarm = async () => {
    await postReq2(
      {
        path: "/warning-system/update",
      },
      dispatch
    );
  };

  return (
    <Box className="flex justify-center items-center w-screen h-screen">
      <Button
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={handleAlarm}
      >
        手動警告
      </Button>
    </Box>
  );
};
