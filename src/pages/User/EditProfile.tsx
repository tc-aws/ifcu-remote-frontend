import { Delete, Edit } from "@mui/icons-material";
import { Button } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import { useDispatch } from "react-redux";
import * as yup from "yup";
import {
  ButtonContainer,
  CountdownButton,
  FormContainer,
  FormContent,
  FormIcon,
  FormLayout,
  FormName,
  FormRow,
  HFlex,
  InputField,
  InputFieldWithEye,
  PageLayout,
  ResponsiveButton,
  ToolBar,
} from "../../components";
import { setPageAlert } from "../../state/pageAlertSlice";
import {
  getUser,
  handleLogout,
  parseIcon,
  postReq2,
  refreshJwtToken,
} from "../../utils";

export const EditProfile: React.FC = () => {
  const dispatch = useDispatch();

  const user = getUser();

  const formikProfile = useFormik({
    initialValues: {
      displayName: user.displayName as string,
      quote: user.quote as string,
      icon: user.icon as string,
    },
    validationSchema: yup.object({
      displayName: yup.string(),
      quote: yup.string(),
    }),
    onSubmit: async (values) => {
      handleUpdateProfile(values);
    },
  });

  const formikEmail = useFormik({
    initialValues: {
      email: user.email as string,
      verificationId: "",
      verificationCode: "",
      password: "",
      showPassword: false,
    },
    validationSchema: yup.object({
      email: yup.string().email("Invalid email format"),
      verificationCode: yup
        .string()
        .required("Email verification code is required"),
      password: yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      handleUpdateEmail(values);
    },
  });

  const formikPassword = useFormik({
    initialValues: {
      oldPassword: "",
      newPassword: "",
      newPasswordAgain: "",
      showOldPassword: false,
      showNewPassword: false,
    },
    validationSchema: yup.object({
      oldPassword: yup.string().required("Password is required"),
      newPassword: yup
        .string()
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/,
          "Password must contain at least one lowercase letter, one uppercase letter, one number, and be at least 6 characters long"
        )
        .required("Password is required"),
      newPasswordAgain: yup
        .string()
        .test("required", "Two passwords are different", (value, context) => {
          const {
            parent: { newPassword },
          } = context;
          return newPassword === value;
        }),
    }),
    onSubmit: async (values) => {
      handleUpdatePassword(values);
    },
  });

  const formikDelete = useFormik({
    initialValues: {
      deletePhrase: "",
    },
    onSubmit: async () => {
      handleDeleteAccount();
    },
  });

  const handleChangeIcon = () => {
    const formData = new FormData();
    const imagefile: any = document.querySelector("#icon-upload");
    const image = imagefile.files[0];

    if (image) {
      formData.append("icon", image);
      postReq2(
        {
          path: "/user/upload-icon",
          data: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
        dispatch
      ).then(async (res) => {
        if (res.data.icon) {
          await formikProfile.setFieldValue("icon", res.data.icon);
        }
      });
    }
  };

  const handleUpdateProfile = async (values: any) => {
    const { displayName, quote, email, icon } = values;

    await postReq2(
      {
        path: "/user/update-profile",
        data: { displayName, quote, email, icon },
      },
      dispatch
    )
      .then((res) => res.data.jwtToken)
      .then((token) => {
        refreshJwtToken(token);
        dispatch(
          setPageAlert({
            severity: "success",
            text: "UPDATED PROFILE",
          })
        );
      });
  };

  const handleSendCode = async (): Promise<void> => {
    await postReq2(
      {
        path: "/email/send/verify-email",
        data: {
          email: formikEmail.values.email,
        },
      },
      dispatch
    ).then(async (res) => {
      if (res.data) {
        const { verificationId } = res.data;
        await formikEmail.setFieldValue("verificationId", verificationId);
        dispatch(
          setPageAlert({
            severity: "success",
            text: "Email Verification Code is sent",
          })
        );
      }
    });
  };

  const handleUpdateEmail = async (values: any) => {
    const { email, verificationId, verificationCode, password } = values;
    await postReq2(
      {
        path: "/user/update-email",
        data: {
          email,
          verificationId,
          verificationCode,
          password,
        },
      },
      dispatch
    )
      .then((res) => res.data.jwtToken)
      .then((token) => {
        refreshJwtToken(token);
        dispatch(
          setPageAlert({
            severity: "success",
            text: "UPDATED EMAIL",
          })
        );
      });
  };

  const handleUpdatePassword = async (values: any) => {
    const { oldPassword, newPassword } = values;
    await postReq2(
      {
        path: "/user/update-password",
        data: { oldPassword, newPassword },
      },
      dispatch
    ).then((res) => {
      if (res.data) {
        dispatch(
          setPageAlert({
            severity: "success",
            text: "UPDATED PASSWORD",
          })
        );
      }
    });
  };

  const handleDeleteAccount = async () => {
    await postReq2(
      {
        path: "/user/delete-account",
      },
      dispatch
    ).then((res) => {
      if (res.data) {
        dispatch(
          setPageAlert({
            severity: "success",
            text: "DELETED",
          })
        );
        handleLogout();
      }
    });
  };

  return (
    <PageLayout>
      <FormLayout>
        <FormContainer>
          <ToolBar text="EDIT PROFILE" />
          <FormRow>
            <FormName>ICON</FormName>
            <FormContent>
              <HFlex>
                <FormIcon src={parseIcon(formikProfile.values.icon)} />
                <HFlex justifyContent={"flex-end"} spacing={2}>
                  <ResponsiveButton
                    text={"CHANGE ICON"}
                    component="label"
                    variant="outlined"
                    icon={<Edit />}
                  >
                    <input
                      id="icon-upload"
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={() => {
                        handleChangeIcon();
                      }}
                    />
                  </ResponsiveButton>
                  <ResponsiveButton
                    text={"REMOVE ICON"}
                    color="warning"
                    variant="outlined"
                    icon={<Delete />}
                    onClick={async () => {
                      await formikProfile.setFieldValue(
                        "icon",
                        "default-icon.jpg"
                      );
                    }}
                  />
                </HFlex>
              </HFlex>
            </FormContent>
          </FormRow>

          <FormRow>
            <FormName>USERNAME</FormName>
            <FormContent>
              <InputField disabled value={user.username} />
            </FormContent>
          </FormRow>

          <FormRow>
            <FormName>DISPLAY NAME</FormName>
            <FormContent>
              <InputField
                id="displayName"
                name="displayName"
                value={formikProfile.values.displayName}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={
                  formikProfile.touched.displayName &&
                  Boolean(formikProfile.errors.displayName)
                }
                helperText={
                  formikProfile.touched.displayName &&
                  formikProfile.errors.displayName
                }
              />
            </FormContent>
          </FormRow>

          <FormRow>
            <FormName>QUOTE</FormName>
            <FormContent>
              <InputField
                id="quote"
                name="quote"
                value={formikProfile.values.quote}
                onChange={formikProfile.handleChange}
                onBlur={formikProfile.handleBlur}
                error={
                  formikProfile.touched.quote &&
                  Boolean(formikProfile.errors.quote)
                }
                helperText={
                  formikProfile.touched.quote && formikProfile.errors.quote
                }
              />
            </FormContent>
          </FormRow>

          <ButtonContainer>
            <Button
              className="mt-4!"
              fullWidth
              variant="outlined"
              onClick={() => formikProfile.handleSubmit()}
            >
              UPDATE PROFILE
            </Button>
          </ButtonContainer>
        </FormContainer>

        <FormContainer>
          <ToolBar text="UPDATE EMAIL" />
          <FormRow>
            <FormName>EMAIL</FormName>
            <FormContent>
              <InputField
                id="email"
                name="email"
                placeholder={formikEmail.values.email}
                onChange={formikEmail.handleChange}
                onBlur={formikEmail.handleBlur}
                error={
                  formikEmail.touched.email && Boolean(formikEmail.errors.email)
                }
                helperText={
                  formikEmail.touched.email && formikEmail.errors.email
                }
              />
            </FormContent>
          </FormRow>

          <FormRow>
            <FormName>VERIFICATION CODE</FormName>
            <HFlex
              spacing={2}
              alignItems={
                formikEmail.touched.verificationCode &&
                Boolean(formikEmail.errors.verificationCode)
                  ? "flex-start"
                  : "center"
              }
            >
              <InputField
                fullWidth
                id="verificationCode"
                name="verificationCode"
                type="verificationCode"
                value={formikEmail.values.verificationCode}
                onChange={formikEmail.handleChange}
                onBlur={formikEmail.handleBlur}
                error={
                  formikEmail.touched.verificationCode &&
                  Boolean(formikEmail.errors.verificationCode)
                }
                helperText={
                  formikEmail.touched.verificationCode &&
                  formikEmail.errors.verificationCode
                }
              />
              <CountdownButton fn={handleSendCode}>SEND</CountdownButton>
            </HFlex>
          </FormRow>

          <FormRow>
            <FormName>CURRENT PASSWORD</FormName>
            <FormContent>
              <InputFieldWithEye
                id="password"
                name="password"
                type={formikEmail.values.showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={formikEmail.values.password}
                onChange={formikEmail.handleChange}
                onBlur={formikEmail.handleBlur}
                error={
                  formikEmail.touched.password &&
                  Boolean(formikEmail.errors.password)
                }
                helperText={
                  formikEmail.touched.password && formikEmail.errors.password
                }
                eyeOnClick={async () => {
                  await formikEmail.setFieldValue(
                    "showPassword",
                    !formikEmail.values.showPassword
                  );
                }}
                eyeToggle={formikEmail.values.showPassword}
              />
            </FormContent>
          </FormRow>

          <ButtonContainer>
            <Button
              className="mt-4!"
              fullWidth
              variant="outlined"
              onClick={() => formikEmail.handleSubmit()}
            >
              UPDATE EMAIL
            </Button>
          </ButtonContainer>
        </FormContainer>

        <FormContainer>
          <ToolBar text="UPDATE PASSWORD" />
          <FormRow>
            <FormName>CURRENT PASSWORD</FormName>
            <FormContent>
              <InputFieldWithEye
                id="oldPassword"
                name="oldPassword"
                type={
                  formikPassword.values.showOldPassword ? "text" : "password"
                }
                autoComplete="new-password"
                value={formikPassword.values.oldPassword}
                onChange={formikPassword.handleChange}
                onBlur={formikPassword.handleBlur}
                error={
                  formikPassword.touched.oldPassword &&
                  Boolean(formikPassword.errors.oldPassword)
                }
                helperText={
                  formikPassword.touched.oldPassword &&
                  formikPassword.errors.oldPassword
                }
                eyeOnClick={async () => {
                  await formikPassword.setFieldValue(
                    "showOldPassword",
                    !formikPassword.values.showOldPassword
                  );
                }}
                eyeToggle={formikPassword.values.showOldPassword}
              />
            </FormContent>
          </FormRow>

          <FormRow>
            <FormName>NEW PASSWORD</FormName>
            <FormContent>
              <InputFieldWithEye
                id="newPassword"
                name="newPassword"
                type={
                  formikPassword.values.showNewPassword ? "text" : "password"
                }
                autoComplete="new-password"
                value={formikPassword.values.newPassword}
                onChange={formikPassword.handleChange}
                onBlur={formikPassword.handleBlur}
                error={
                  formikPassword.touched.newPassword &&
                  Boolean(formikPassword.errors.newPassword)
                }
                helperText={
                  formikPassword.touched.newPassword &&
                  formikPassword.errors.newPassword
                }
                eyeOnClick={async () => {
                  await formikPassword.setFieldValue(
                    "showNewPassword",
                    !formikPassword.values.showNewPassword
                  );
                }}
                eyeToggle={formikPassword.values.showNewPassword}
              />
            </FormContent>
          </FormRow>

          <FormRow>
            <FormName>ENTER NEW PASSWORD AGAIN</FormName>
            <FormContent>
              <InputFieldWithEye
                id="newPasswordAgain"
                name="newPasswordAgain"
                type={
                  formikPassword.values.showNewPassword ? "text" : "password"
                }
                autoComplete="new-password"
                value={formikPassword.values.newPasswordAgain}
                onChange={formikPassword.handleChange}
                onBlur={formikPassword.handleBlur}
                error={
                  formikPassword.touched.newPasswordAgain &&
                  Boolean(formikPassword.errors.newPasswordAgain)
                }
                helperText={
                  formikPassword.touched.newPasswordAgain &&
                  formikPassword.errors.newPasswordAgain
                }
                eyeOnClick={async () => {
                  await formikPassword.setFieldValue(
                    "showNewPassword",
                    !formikPassword.values.showNewPassword
                  );
                }}
                eyeToggle={formikPassword.values.showNewPassword}
              />
            </FormContent>
          </FormRow>

          <ButtonContainer>
            <Button
              className="mt-4!"
              fullWidth
              variant="outlined"
              onClick={() => formikPassword.handleSubmit()}
            >
              UPDATE PASSWORD
            </Button>
          </ButtonContainer>
        </FormContainer>

        <FormContainer>
          <ToolBar text="DELETE ACCOUNT" />

          <FormRow>
            <FormName>TYPE "DELETE"</FormName>
            <FormContent>
              <InputField
                id="deletePhrase"
                name="deletePhrase"
                value={formikDelete.values.deletePhrase}
                onChange={formikDelete.handleChange}
              />
            </FormContent>
          </FormRow>

          <ButtonContainer>
            <Button
              className="mt-4!"
              fullWidth
              disabled={formikDelete.values.deletePhrase !== "DELETE"}
              variant="contained"
              color="warning"
              onClick={() => formikDelete.handleSubmit()}
            >
              CONFIRM DELETE
            </Button>
          </ButtonContainer>
        </FormContainer>
      </FormLayout>
    </PageLayout>
  );
};
