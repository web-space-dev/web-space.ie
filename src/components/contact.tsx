"use client";

import styled from "@emotion/styled";
import React, { useState, FormEvent, useEffect, useRef } from "react";
import { breakpoints, colors } from "../styles/variables";
import ArrowUpRight from "../icons/arrowUpRight";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

// Phones, and any screen too short for the full-size form
const compact = `@media (max-width: ${breakpoints.sm}px), (max-height: 940px)`;

const StyledWrapper = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(29, 29, 29, 0.2);
  backdrop-filter: blur(15px);
  z-index: 1000;
`;
const StyledImage = styled.div<{ dark: boolean }>`
  position: absolute;
  top: 14px;
  left: 8px;
  z-index: 1001;
  color: ${(props) => (props.dark ? colors.white : colors.black)};
  img {
    fill: currentColor;
  }
`;

const WrapperContent = styled(motion.div)`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  height: 100vh;
  height: 100dvh;
  padding: 64px 28px 24px;

  ${compact} {
    padding: 60px 14px 14px;
  }
`;

const StyledBoxContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: max-content;
`;

const StyledBox = styled(motion.div)`
  background: rgba(255, 255, 255, 1);
  padding: 40px;
  border-radius: 20px;
  max-width: 600px;
  width: 100%;
  margin-left: auto;
  margin-right: auto;
  display: flex;
  justify-content: center;
  flex: 0 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;

  @media all and (max-width: ${breakpoints.md}px) {
    max-width: 100%;
    padding: 30px;
  }
  @media all and (max-width: ${breakpoints.sm}px) {
    max-width: 100%;
  }
  ${compact} {
    padding: 20px;
  }
`;

const StyledHeading = styled.p`
  font-size: 36px;
  font-weight: 500;
  line-height: 42px;
  color: ${colors.black};
  letter-spacing: 2px;
  opacity: 0.87;
  margin: 0px 0px 30px 0px;
  @media all and (max-width: ${breakpoints.md}px) {
    font-size: 32px;
    line-height: 40px;
    margin: 0px 0px 25px 0px;
  }
  @media all and (max-width: ${breakpoints.sm}px) {
    font-size: 26px;
    line-height: 35px;
  }
  ${compact} {
    font-size: 21px;
    line-height: 27px;
    letter-spacing: 1px;
    margin: 0px 0px 16px 0px;
  }
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const InputWrapper = styled.div`
  margin: 0px;
  position: relative;
`;

const StyledInput = styled.input`
  margin: 0px;
  width: 100%;
  height: 63px;
  border-radius: 12px;
  padding: 20px;
  background-color: ${colors.white};
  color: ${colors.black};

  &:focus {
    outline: none;
  }
  @media all and (max-width: ${breakpoints.md}px) {
    width: 100%;
    height: 53px;
  }
  @media all and (max-width: ${breakpoints.sm}px) {
    height: 50px;
  }
  ${compact} {
    height: 50px;
  }
`;

const Label = styled.label`
  margin-left: 10px;
  position: absolute;
  left: 0.6rem;
  top: 0.6rem;
  transition: all 0.3s ease;
  pointer-events: none;
  background-color: transparent;
  color: ${colors.black};

  &.active {
    top: -2px;
    left: 11px;
    font-size: 0.75rem;
  }
  @media all and (max-width: ${breakpoints.md}px) {
    margin-left: 7px;
    font-size: 20px;
    &.active {
      font-size: 14px;
      left: 14px;
    }
  }
  @media all and (max-width: ${breakpoints.sm}px) {
    margin-left: 4px;
    font-size: 18px;
    &.active {
      font-size: 12px;
      left: 17px;
    }
  }
`;

const StyledIcon = styled(ArrowUpRight)`
  height: 30px;
  margin-left: 28px;

  transition: 0.3s ease;
`;
const StyledButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${colors.white};
  padding: 20px;
  margin-top: 16px;
  border-radius: 26px;
  width: 313px;
  margin-left: auto;
  margin-right: auto;
  height: 79px;
  color: rgba(29, 29, 29, 1);
  font-weight: 500;
  letter-spacing: 2px;
  border: 2px solid ${colors.blackLight};
  font-size: 24px;
  transition: 0.3s ease;

  &:hover {
    background-color: ${colors.accent};
    border-color: ${colors.accent};
    color: ${colors.white};

    path {
      fill: ${colors.white};
    }

    .styled-icon {
      transform: rotate(45deg);
    }
  }

  @media all and (max-width: ${breakpoints.md}px) {
    width: 100%;
    height: 63px;
    padding: 10px;
    margin-bottom: 20px;
  }

  ${compact} {
    height: 56px;
    padding: 10px;
    margin-top: 4px;
    margin-bottom: 0px;
  }
`;

const StyledContactWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  max-width: 600px;
  flex-shrink: 0;
  background-color: rgba(57, 151, 156, 0.2);
  padding: 10px;
  border-radius: 20px;
  height: 70px;
  margin-top: 20px;
  margin-left: auto;
  margin-right: auto;

  @media all and (max-width: ${breakpoints.md}px) {
    max-width: 100%;
  }
  ${compact} {
    height: 60px;
    margin-top: 8px;
  }
`;

const StyledSquare = styled.div<StyledSquareProps>`
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  line-height: 1;
  letter-spacing: 1.2px;
  color: ${(props) => (props.dark ? colors.white : colors.black)};
  font-size: 34px;
  padding: 11px 12px 12px 13px;
  border-radius: 14px;
  transition: all 0.3s ease-in-out;
  backfdrop-filter: blur(15px);
  cursor: pointer;

  &:hover {
    background-color: rgba(57, 151, 156, 0.2);
  }
  @media all and (max-width: ${breakpoints.sm}px) {
    font-size: 28px;
  }
`;

const StyledHelperText = styled.p<{ error?: string }>`
  font-size: 16px;
  color: ${(props) => (props.error === "true" ? "red" : colors.black)};
  margin: 0 0 0 5px;

  &:empty {
    display: none;
  }
`;

// const StyledPopup = styled.div`
//   position: fixed;
//   top: 50%;
//   left: 50%;
//   transform: translate(-50%, -50%);
//   background-color: white;
//   color: black;
//   padding: 50px;
//   border-radius: 20px;
//   z-index: 1000;
//   text-align: center;
//   `;

interface StyledSquareProps {
  dark: boolean;
}

const InputField = ({
  value,
  type,
  id,
  name,
  placeholder,
  onChange,
  inputRef,
}: {
  value: string;
  type: string;
  id: string;
  name: string;
  placeholder: string;
  onChange: (e: any) => void;
  inputRef?: any;
}) => {
  const [isActive, setIsActive] = useState(value !== "");

  useEffect(() => {
    setIsActive(value !== "");
  }, [value]);

  const handleFocus = () => {
    setIsActive(true);
  };

  const handleBlur = (e) => {
    if (e.target.value === "") {
      setIsActive(false);
    }
  };

  return (
    <InputWrapper>
      <StyledInput
        type={type}
        id={id}
        name={name}
        onFocus={handleFocus}
        onBlur={handleBlur}
        value={value}
        onChange={onChange}
        ref={inputRef}
      />
      <Label htmlFor={id} className={isActive ? "active" : ""}>
        {placeholder}
      </Label>
    </InputWrapper>
  );
};

const variants = {
  open: {
    y: 0,
    opacity: 1,
    transition: {
      y: { stiffness: 1000, velocity: -100 },
    },
  },
  closed: {
    y: 50,
    opacity: 0,
    transition: {
      y: { stiffness: 1000 },
    },
  },
};

interface ContactProps {
  isOpen: boolean;
  onClose: () => void;
  dark: boolean;
  defaultSubject?: string;
}

export function Contact({
  isOpen,
  onClose,
  dark,
  defaultSubject,
}: ContactProps) {
  const nameInputRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [subject, setSubject] = useState("");
  const [number, setNumber] = useState("");
  const [numberError, setNumberError] = useState("");
  const [message, setMessage] = useState("");
  const [messageError, setMessageError] = useState("");
  const [submitStatus, setSubmitStatus] = useState("idle");

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  useEffect(() => {
    // On touch screens, leave it to the user to open the keyboard
    if (isOpen && !window.matchMedia("(pointer: coarse)").matches) {
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 0);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setSubject(defaultSubject || "");
    }
  }, [defaultSubject, isOpen]);

  // if (!isOpen) {
  //   return null;
  // }

  const stopPropagation = (e) => {
    e.stopPropagation();
  };
  const handleSubmit = async (event: FormEvent) => {
    setSubmitStatus("idle");

    setLoading(true);

    event.preventDefault();

    // Validate the form
    let isValid = true;

    // Name validation
    if (name.trim() === "") {
      setNameError("Name is required");
      isValid = false;
    } else {
      setNameError("");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError("Invalid email");
      isValid = false;
    } else {
      setEmailError("");
    }

    // Number validation
    // Allows formats like +353 87 123 4567 and (01) 234-5678
    const numberRegex = /^\+?[0-9\s().-]+$/;
    if (!numberRegex.test(number.trim()) || !/[0-9]/.test(number)) {
      setNumberError("Invalid number");
      isValid = false;
    } else {
      setNumberError("");
    }

    // Message validation
    if (message.trim() === "") {
      setMessageError("Message is required");
      isValid = false;
    } else {
      setMessageError("");
    }

    if (!isValid) {
      setLoading(false);

      return;
    }

    const body = {
      name,
      email,
      subject,
      number,
      message,
    };

    // Send a message to Slack
    try {
      const response = await fetch("/api/slack", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const responseData = await response.json();
      console.log(responseData);
      setLoading(false);

      if (responseData.success) {
        setSubmitStatus("success");
        setName("");
        setEmail("");
        setNumber("");
        setMessage("");
      } else {
        setSubmitStatus("error");
      }

      // Optionally, you can handle success (e.g., show a success message)
      // console.log('Form submitted successfully');
    } catch (error) {
      // Handle error
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
      setLoading(false);
    }
  };
  if (!isOpen) {
    return null;
  }
  return (
    <StyledWrapper onClick={onClose}>
      <Link href="/">
        <StyledImage dark={dark} onClick={onClose}>
          <Image src="/logo-icon-white.svg" alt="Logo" width={40} height={40} />
        </StyledImage>
      </Link>
      <WrapperContent>
        <StyledBox
          variants={variants}
          initial="closed"
          animate={isOpen ? "open" : "closed"}
          exit="closed"
          onClick={stopPropagation}
        >
          <StyledBoxContentWrapper>
            <StyledHeading>
              Get in contact and leave a little description of your request and
              one of our team will get back to you.
            </StyledHeading>
            <StyledForm onSubmit={handleSubmit}>
              <InputField
                type="text"
                id="name"
                name="name"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                inputRef={nameInputRef}
              />
              <StyledHelperText error="true">{nameError}</StyledHelperText>

              <InputField
                type="email"
                id="email"
                name="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <StyledHelperText error="true">{emailError}</StyledHelperText>
              <InputField
                type="text"
                id="subject"
                name="subject"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
              <InputField
                type="tel"
                id="number"
                name="number"
                placeholder="Number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
              <StyledHelperText error="true">{numberError}</StyledHelperText>
              <InputField
                type="text"
                id="message"
                name="message"
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <StyledHelperText error="true">{messageError}</StyledHelperText>

              <StyledHelperText
                error={submitStatus === "error" ? "true" : "false"}
              >
                {submitStatus === "error"
                  ? "There was a problem sending your message"
                  : submitStatus === "success" &&
                    "Thank you, your message has been sent!"}
              </StyledHelperText>
              <StyledButton disabled={loading}>
                {loading ? "Sending" : "Send"}
                <StyledIcon className="styled-icon" />
              </StyledButton>
            </StyledForm>
          </StyledBoxContentWrapper>
        </StyledBox>

        <StyledContactWrapper onClick={stopPropagation}>
          <StyledSquare dark={dark} onClick={stopPropagation}>
            {" "}
            Contact{" "}
          </StyledSquare>
          <StyledSquare dark={dark} onClick={onClose}>
            <Image
              src={dark ? "/svg/icon-close.svg" : "/svg/icon-close-black.svg"}
              alt="close icon"
              width={24}
              height={24}
            />
          </StyledSquare>
        </StyledContactWrapper>
      </WrapperContent>
    </StyledWrapper>
  );
}
