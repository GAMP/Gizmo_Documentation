---
title: How to connect online payments
order: 2.5
searchPhrases:
  - Online payments
  - Payment provider
  - Stripe
  - Webhook
  - Callback URL
---

Online payments let a guest top up their deposit right from Gizmo Client -- by card or by other methods the payment service supports. The operator can also use an online payment method to pay for a sale or a reservation in Gizmo Manager. This guide shows how to connect a payment provider to Gizmo.

## Supported providers

Gizmo has built-in integrations with these payment providers. The fields are what you fill in Gizmo; their values come from your account dashboard of the provider.

<table header="row">
<colgroup><col width="150"/><col width="150"/><col width="486"/></colgroup>
<tr>
<td>

Provider

</td>
<td>

`<provider>` in the callback URL

</td>
<td>

Fields in Gizmo

</td>
</tr>
<tr>
<td>

Stripe

</td>
<td>

`stripe`

</td>
<td>

**Secret key**, **Web hook secret key**

</td>
</tr>
<tr>
<td>

OPay

</td>
<td>

`opay`

</td>
<td>

**Public Key**, **Private Key**, **Merchant Id**

</td>
</tr>
<tr>
<td>

Kaspi

</td>
<td>

`kaspi`

</td>
<td>

**Service ID**, **Referer Host**

</td>
</tr>
<tr>
<td>

Click.uz

</td>
<td>

`click`

</td>
<td>

**Service Id**, **Secret Key**, **Merchant Id**, **Merchant user Id**

</td>
</tr>
<tr>
<td>

Bakai

</td>
<td>

`bakai`

</td>
<td>

**Token**, **Link TTL Seconds**

</td>
</tr>
<tr>
<td>

Bpay QR MIA

</td>
<td>

`bpay-qrmia`

</td>
<td>

**Merchant Id**, **Secret Key**, **Callback Url**, **Use Test Environment**, **Point Id**, **QR TTL Seconds**. Payments are made in Moldovan lei (MDL)

</td>
</tr>
<tr>
<td>

YooKassa

</td>
<td>

`yookassa`

</td>
<td>

**shopID**, **secretKey**, **SBP support**, **Only SBP**. Payments are made in Russian rubles

</td>
</tr>
<tr>
<td>

Tinkoff

</td>
<td>

`tinkoff`

</td>
<td>

**Terminal ID**, **Password**, **Only SBP**

</td>
</tr>
<tr>
<td>

Cloud payments

</td>
<td>

`cloudpayments`

</td>
<td>

**Public ID**, **Password**

</td>
</tr>
<tr>
<td>

Pay Selection

</td>
<td>

`payselection`

</td>
<td>

**Site ID**, **Secret key**

</td>
</tr>
</table>

YooKassa, Tinkoff, Cloud payments and Pay Selection work with Russian merchant accounts. **SBP** in their fields is the Russian Faster Payments System.

If your provider is not in the list, it cannot be connected as an online payment method. You can still accept such payments with an offline payment method -- see Step 3 in [How to set up payment methods](./payment-methods.md).

## What you need in advance

- An account with the payment provider.
- Gizmo Server reachable from the internet: a public static IP address or a domain name, a port forwarded on the router and, for most providers, access over https. For details, see **What you need for online payments** in [How to set up payment methods](./payment-methods.md) and [Port forwarding -- what it is and why you need it](./../../../articles/port-forwarding.md).

The payment service reports every payment to Gizmo Server at a **callback URL** like this:

```
https://<server address>:<port>/api/payments/<provider>/callback
```

where `<server address>` is the public IP address or domain name of the server, `<port>` is the external port forwarded to Gizmo Server, and `<provider>` is the value from the table above, for example `stripe`.

## Step 1. Set up your account in the provider's dashboard

In the provider's dashboard:

1. Create a shop, site or terminal for the club, if the provider requires it.
2. Enter the callback URL with your provider's value in the field for payment notifications (it can be called webhook, notification URL, callback URL and so on).
3. Copy the keys and IDs listed in the table above for your provider -- you will need them in Step 2.

**Stripe**

1. In the Stripe Dashboard, add a webhook endpoint with the URL `https://<server address>:<port>/api/payments/stripe/callback`.
2. Select the events `checkout.session.completed` and `checkout.session.expired`. If you use payment methods with delayed confirmation, also select `checkout.session.async_payment_succeeded`.
3. Copy the endpoint's signing secret -- it goes to the **Web hook secret key** field. The **Secret key** field takes the secret API key of your Stripe account.

> [!WARNING]
>
> Gizmo does not create a Stripe payment until at least one webhook endpoint is registered in your Stripe account. Without it, the payment fails with the error "The Stripe webhook endpoint is not registered."

**Bpay QR MIA**

Besides the provider's dashboard, enter the callback URL `https://<server address>:<port>/api/payments/bpay-qrmia/callback` in the **Callback Url** field in Gizmo. Turn on **Use Test Environment** only while you test the connection.

## Step 2. Create an online payment method in Gizmo

1. Open **Settings -> Financial -> Payment Methods**. In the **Additional payment methods** block, click **+ Create payment method** and choose **Online**.
2. On the **Payment providers** page, click the card of your provider. A provider that is already connected is marked **Already added** -- each provider can be added only once.
3. In the **Payment provider options** block, fill in the provider's fields with the values from the dashboard (see the table above).
4. Fill in the general fields of the payment method:
   - **Name** -- how the payment method is called in the interface;
   - **Manager** and **Client** -- where the method is available;
   - **Fiscal** -- whether the payment goes to a fiscal receipt through the club's fiscal register. The **Fiscal receipt payment type** field is locked for online methods: an online payment is always recorded as a card payment.
5. Save.

The fields of the payment method are described in [Payment method card](./../../../configure/finance/paymet-methods/payment-method-card.md).

## Step 3. Set up deposit top-ups in the client shell

Set the minimum and maximum top-up amount and the preset amounts -- see Step 4 in [How to set up payment methods](./payment-methods.md). There you also set **Payment success URL** and **Payment failure URL** -- the pages the guest is taken to after paying.

## Result

The guest tops up the deposit from Gizmo Client through the chosen payment service. Gizmo receives the payment confirmation at the callback URL and credits the money to the deposit.

To check, make a test top-up and open **POS -> Electronic payments** in Gizmo Manager. The payment is shown with its status: **Pending** while Gizmo waits for confirmation, **Captured** after the provider confirms it, and **Completed** after the money is credited to the deposit. A payment that did not go through gets the status **Declined**, **Expired** or **Failed**. The list can be filtered by date, payment method, status, branch, operator and user.

If a payment does not go through, check:

- the callback URL in the provider's dashboard: the server address, the port and the provider value in the path;
- port forwarding and access to the server from the internet over https;
- the values of the provider fields in Gizmo -- they are easy to mix up when copying;
- the payment amount: if the amount confirmed by the provider differs from the amount in Gizmo, the payment gets the **Failed** status and the money is not credited;
- for Stripe -- that the webhook endpoint is registered and the **Web hook secret key** is the signing secret of that endpoint.
