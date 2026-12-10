/*
 * "Buy the team a chai": voluntary support. Everything on the site is free;
 * paying unlocks nothing. No server is involved: a UPI QR code to scan, a
 * button that opens a UPI app (on phones), or a Razorpay Payment Page (a page
 * Razorpay hosts: cards, UPI, netbanking). The payer chooses the amount.
 *
 * Before launch, fill in at least one of `upiId` and `paymentPage`. With
 * neither, the support page says support opens soon.
 */
import { business } from '#lib/site.ts';

export const support = {
	/** The UPI ID (VPA) that receives support, e.g. "designedforscience@okicici". */
	upiId: 'prithvi.myk-1@okaxis',
	/** A Razorpay Payment Page link, e.g. "https://razorpay.me/@designedforscience". */
	paymentPage: '',
	/** Name the UPI app shows the payer. */
	payee: business.name,
	/**
	 * The QR code of upiLink(): static/upi-qr.svg. Scanned by any UPI app.
	 * When upiId (or the business name) changes, make a new one: an SVG QR code
	 * of exactly upiLink(), e.g. with the `qrcode` npm package.
	 */
	qr: 'upi-qr.svg' as const
};

export const canSupport = () => Boolean(support.upiId || support.paymentPage);

/**
 * The UPI payment link (opens the payer's UPI app on a phone; they choose the
 * amount). Written by hand, not with URLSearchParams: some UPI apps read "%40"
 * and "+" literally, so the ID keeps its "@" and spaces are "%20".
 */
export const upiLink = () =>
	`upi://pay?pa=${support.upiId}&pn=${encodeURIComponent(support.payee)}&cu=INR`;
