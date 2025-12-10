import {
  PaymentElement,
  useElements,
  useStripe,
  CardElement,
  LinkAuthenticationElement
} from "@stripe/react-stripe-js";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import classes from "./stripe.module.css";

const CheckoutForm = (props) => {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  useEffect(() => {
    props.loader(false);
    if (!stripe) {
      return;
    }

    const clientSecret = new URLSearchParams(window.location.search).get(
      "payment_intent_client_secret",
    );

    if (!clientSecret) {
      return;
    }
    stripe.retrievePaymentIntent(clientSecret).then(({ paymentIntent }) => {
      switch (paymentIntent.status) {
        case "succeeded":
          alert("Payment succeeded!");
          break;
        case "processing":
          setMessage("Your payment is processing.");
          break;
        case "requires_payment_method":
          setMessage("Your payment was not successful, please try again.");
          break;
        default:
          setMessage("Something went wrong.");
          break;
      }
    });

  }, [stripe]);

  const handleSubmit = async (event) => {
    event.preventDefault();



    if (!stripe || !elements) {
      return;
    }
    setIsLoading(true)

    const { response, error } = await stripe.confirmSetup({
      elements,
      confirmParams: {
        return_url: `${process.env.NEXT_PUBLIC_STRIPE_API_PORT}/booking/service-detail?payment=true&step=4&payment_intent_client_secret=${props.clientSecret}`,
      },
    });
    console.log(response)
    alert(message)
    if (error.type === "card_error" || error.type === "validation_error") {
      setMessage(error.message);
    } else {
      setMessage("An unexpected error occured.");
    }

    setIsLoading(false);
  };

  // const handleSubmit = async (event) => {
  //   event.preventDefault();

  //   if (!stripe || !elements) {
  //     return;
  //   }

  //   setIsLoading(true);

  //   const { token, error } = await stripe.createPaymentMethod({
  //     type: 'card',
  //     card: elements.getElement(CardElement),
  //   });
  //   console.log()
  //   if (error) {
  //     console.error(error);
  //     setIsLoading(false);
  //     return;
  //   }

  //   const response = await fetch('/api/checkout/stripe', {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify({
  //       total: props.total * 100, currency: "usd"
  //       // Replace with the desired amount in cents
  //     }),
  //   });

  //   const { clientSecret } = await response.json();

  //   const result = await stripe.confirmCardPayment(clientSecret, {
  //     payment_method: token.id,
  //   });

  //   if (result.error) {
  //     console.error(result.error);
  //   } else {
  //     console.log(result.paymentIntent);
  //   }

  //   setIsLoading(false);

  // };
  console.log(message)
  return (
    // onSubmit={handleSubmit} 
    <div className={classes.body}>
      <form id="payment-form" className={classes.form}>
        <LinkAuthenticationElement />
        <PaymentElement
          id="payment-element"
          className={classes.payment_element}
        />
        <button disabled={isLoading || !stripe || !elements} id="submit" onClick={handleSubmit}>
          <span id="button-text">
            {isLoading ? (
              <div className={classes.spinner} id="spinner"></div>
            ) : (
              `Pay ${props.total} GBP/ Clean`
            )}
          </span>
        </button>

        {message && (
          <div id="payment-message" className={classes.payment_message}>
            {message}
          </div>
        )}
      </form>
    </div>
  );
};

export default CheckoutForm;
