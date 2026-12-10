import Link from "next/link";
import details from "@/data/featured-card-details.json";

export function CardCashbackExample({ cardId }) {
  if (cardId === "yes-uni") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What the standard card costs at renewal</h2>
        <p>At ₹45,000 of qualifying retail spend in the preceding 12 months, the standard card falls short of the waiver threshold. The ₹499 renewal fee comes to <strong>₹588.82</strong> at 18% GST.</p>
        <p>At ₹50,000 of qualifying spend, the standard fee is waived. YES Bank separately lists zero annual fees for Uni RuPay Virtual without this spending requirement.</p>
      </section>
    );
  }
  if (cardId === "slice") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What ₹10,000 of eligible spend turns into</h2>
        <p>₹10,000 of qualifying purchases earns 10,000 monies. If that is your full balance, redeeming in the published 1% tier gives <strong>₹100</strong>.</p>
        <p>Check the conversion in the app before redeeming. The 3% tier requires both a much higher monies balance and a qualifying average savings balance.</p>
      </section>
    );
  }
  if (cardId === "au-ixigo") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What a redemption fee does to 1,000 points</h2>
        <p>On a route offering ₹0.25 per point, 1,000 points cover <strong>₹250</strong> before fees. At ₹99 plus 18% GST for one redemption, the value after that fee is about ₹133.</p>
        <p>The same balance is worth ₹200 before fees on the ₹0.20 e-voucher route. Check the actual price, point value and redemption fee before redeeming.</p>
      </section>
    );
  }
  if (cardId === "yes-kiwi") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What two ₹199 QR purchases earn</h2>
        <p>On the newer free plan, two separate eligible ₹199 purchases each earn 6 Kiwis on their first ₹100. That’s <strong>12 Kiwis worth ₹3</strong> on ₹398 of spending, assuming room under the monthly limit.</p>
        <p>A single eligible ₹398 purchase earns on three complete ₹100 blocks, for 18 Kiwis worth ₹4.50. To withdraw rewards, build a balance of at least 500 Kiwis.</p>
      </section>
    );
  }
  if (cardId === "hsbc-platinum") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What ₹30,000 in eligible purchases can earn</h2>
        <p>At two points per ₹150, ₹30,000 of eligible purchases earns <strong>400 HSBC points</strong>. The calculation excludes portal bonuses and purchases that earn no base points.</p>
        <p>At HSBC’s published 2:1 KrisFlyer ratio, those points represent 200 miles if the transfer meets the app’s requirements. Check expiry and the points needed for the award before transferring.</p>
      </section>
    );
  }
  if (cardId === "au-xcite-ace") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What three months of eligible spending unlocks</h2>
        <p>₹16,000, ₹16,000 and ₹18,000 in eligible net retail purchases in one calendar quarter total <strong>₹50,000</strong>. That meets the published spending condition for up to two domestic airport lounge visits in the following quarter.</p>
        <p>Separately, a qualifying ₹2,000 fuel transaction can waive ₹20 of surcharge if the ₹100 statement-cycle allowance still has room. Check the monthly cashback milestones independently.</p>
      </section>
    );
  }
  if (cardId === "hsbc-live-plus") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What ₹25,000 of eligible purchases earns across both tiers</h2>
        <p>₹15,000 spread across qualifying dining, groceries and utilities would earn ₹1,500 at 10% before the cap. The actual credit for that bucket is <strong>₹1,200</strong>.</p>
        <p>₹10,000 of separate eligible domestic purchases at 1.5% adds ₹150, for <strong>₹1,350 total cashback</strong> before any refunds or reversals.</p>
      </section>
    );
  }
  if (cardId === "hsbc-travelone") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What 1,200 HSBC points can become</h2>
        <p>₹25,000 in eligible airline bookings earns 1,000 points if the bonus bucket has room. Another ₹10,000 in eligible base-rate purchases earns 200 points.</p>
        <p>At the published ratios, <strong>1,200 points</strong> convert to 1,200 KrisFlyer miles or 600 United MileagePlus miles if the transfer qualifies. Check availability, transfer requirements and award taxes before valuing them.</p>
      </section>
    );
  }
  if (cardId === "idfc-power-plus") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What ₹13,500 of qualifying HPCL fuel can earn</h2>
        <p>With complete ₹150 earning blocks and enough room under the cycle credit limit, ₹13,500 would earn 2,700 bank points before the fuel cap. The card awards at most <strong>2,400 points</strong>, worth ₹600 at ₹0.25 per point before applicable fees.</p>
        <p>If the purchases qualify through HP Pay, its own cap applies separately. Up to 600 Happy Coins is ₹150 in eligible HP Pay value. Check the posting and payment route before counting both benefits.</p>
      </section>
    );
  }
  if (cardId === "scapia") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What the same eligible spend earns by route</h2>
        <p>₹10,000 of qualifying domestic Visa purchases earns 1,000 Coins, or ₹200 in eligible app booking value. The same total in qualifying RuPay purchases above the transaction threshold earns 500 Coins, worth ₹100.</p>
        <p>A separate ₹10,000 qualifying booking in the Scapia app earns 2,000 Coins, worth <strong>₹400 in eligible booking value</strong>. Compare the total booking price and any redemption fee before counting it as savings.</p>
      </section>
    );
  }
  if (cardId === "idfc-millennia") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What one redemption fee does to 1,300 points</h2>
        <p>₹20,000 in eligible dining and ₹20,000 in eligible regular purchases earn 1,000 and 300 points respectively, assuming complete ₹200 blocks and room within the cycle’s credit limit.</p>
        <p>At ₹0.25 per point that is ₹325 before fees. With one ₹99 fee plus 18% GST, the value is about <strong>₹208</strong> on ₹40,000 of spending.</p>
      </section>
    );
  }
  if (cardId === "idfc-ashva") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What the same Ashva points are worth in two routes</h2>
        <p>If ₹15,000 of qualifying regular spend posts after the 10X threshold has already been reached, it earns 1,000 points in complete ₹150 blocks, assuming there is room within the cycle’s credit limit.</p>
        <p>That is <strong>₹250</strong> at the standard ₹0.25 value, or <strong>₹400</strong> on an eligible flight or hotel redemption through the app, before any applicable fees.</p>
      </section>
    );
  }
  if (cardId === "sbi-titan") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What two Titan purchases earn in one quarter</h2>
        <p>₹1,50,000 at a qualifying 7.5% Titan merchant would earn ₹11,250 before the cap. With no earlier rewards in that bucket, cashback is limited to <strong>₹10,000</strong>.</p>
        <p>A separate ₹25,000 qualifying Tanishq purchase gives <strong>₹750 in voucher value</strong>, provided that bucket has room. The voucher is usable only under its own redemption terms.</p>
      </section>
    );
  }
  if (cardId === "bob-premier") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">When a month’s points are enough to redeem</h2>
        <p>₹12,000 in eligible dining in one cycle earns 1,200 points at the accelerated rate. Another ₹5,000 in eligible regular purchases earns 100 points.</p>
        <p>That gives <strong>1,300 points</strong> before transaction adjustments. It clears the 1,000-point statement-redemption minimum and has a face value of ₹325 before any applicable charges.</p>
      </section>
    );
  }
  if (cardId === "sbi-tata-neu-infinity") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What a month of Tata groceries and RuPay UPI earns</h2>
        <p>₹45,000 in eligible Tata grocery spending would earn 2,250 NeuCoins at the 5% card rate before caps and rounding. The grocery limit brings it to <strong>2,000 NeuCoins</strong>.</p>
        <p>Another ₹10,000 in separate, eligible non-grocery RuPay UPI payments earns up to 150 NeuCoins at 1.5% before rounding. This example excludes any extra NeuPass offer. SBI transfers earned coins to NeuPass under its own statement timetable.</p>
      </section>
    );
  }
  if (cardId === "sbi-flipkart") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What happens when one cashback bucket fills</h2>
        <p>In one reward quarter, ₹90,000 in eligible Flipkart purchases would earn ₹4,500 at 5% before caps and rounding. The Flipkart bucket pays up to <strong>₹4,000</strong>.</p>
        <p>₹20,000 in separate, eligible Myntra purchases could still earn ₹1,500 at 7.5%. That makes up to <strong>₹5,500 in statement cashback</strong> across the two buckets, assuming qualifying transactions, no prior cashback in the quarter, and no returns or EMI conversion.</p>
      </section>
    );
  }
  if (cardId === "sbi-bpcl-octane") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What three ₹4,000 BPCL fills are worth</h2>
        <p>₹12,000 of qualifying BPCL fuel in one billing cycle would earn 3,000 points before the cap. The card awards <strong>2,500 points</strong>, worth ₹625 if redeemed through the eligible fuel route at four points per rupee.</p>
        <p>If the same fills also qualify for the separate 1% surcharge waiver in one month, the waiver can save up to ₹100 after its own cap.</p>
      </section>
    );
  }
  if (cardId === "phonepe-sbi-select-black") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What posts across three PhonePe card buckets</h2>
        <p>In one month, ₹18,000 in qualifying PhonePe bills reaches the 1,500-point cap. ₹6,000 of qualifying PhonePe insurance reaches its separate 500-point cap. Another ₹8,000 in eligible online spend adds 400 points.</p>
        <p>The total is <strong>2,400 points</strong>, worth ₹2,400 if redeemed at ₹1 per point, assuming all transactions meet the ₹100 minimum and post in the same calendar month.</p>
      </section>
    );
  }
  if (cardId === "icici-hpcl-coral") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What three ₹1,500 HPCL fills earn</h2>
        <p>On ₹4,500 of eligible fuel posted in the same month, 2.5% gives ₹112.50 before the cap. The cashback is capped at <strong>₹100</strong>.</p>
        <p>If every fill also qualifies on an ICICI Bank terminal, the separate 1% surcharge waiver saves up to ₹45. If the station uses another bank’s terminal, only the cashback benefit applies.</p>
      </section>
    );
  }
  if (cardId === "icici-platinum") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">How a large bill changes your points total</h2>
        <p>In one statement cycle, ₹45,000 of qualifying utility payments earns 400 points after the ₹40,000 spend ceiling. A separate ₹10,000 of qualifying insurance earns 100 points.</p>
        <p>Another ₹5,000 in eligible general retail earns 100 points. That makes <strong>600 points</strong> in this example. Check the catalogue and charges to see what they can buy.</p>
      </section>
    );
  }
  if (cardId === "icici-mmt") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">The same spend earns differently by booking type</h2>
        <p>An eligible ₹20,000 MakeMyTrip hotel booking earns 1,200 myCash. A separate ₹20,000 flight booking earns 600 if eligible. An overseas purchase outside MakeMyTrip earns none under the 10 November terms.</p>
        <p>That’s <strong>1,800 myCash</strong> for the two eligible bookings, assuming the full amounts were charged to the card. New rewards expire two years from credit.</p>
      </section>
    );
  }
  if (cardId === "icici-hpcl-super-saver") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What ₹6,000 of HPCL fills earns after the cap</h2>
        <p>Three eligible ₹2,000 fills in one month would earn ₹240 at 4% before the cap. The card pays <strong>₹200 in fuel cashback</strong>.</p>
        <p>If all three fills also qualify for a full 1% surcharge waiver, that saves up to ₹60 of surcharge separately. Any eligible HP Pay Happy Coins are posted to their own balance.</p>
      </section>
    );
  }
  if (cardId === "hdfc-ultimo") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What three eligible payment routes earn</h2>
        <p>₹12,000 in eligible PhonePe purchases earns 1,000 points after the cap. Another ₹8,000 at eligible online brands earns 400, and ₹4,000 in qualifying merchant QR payments earns 40.</p>
        <p>With each purchase counted once, that’s <strong>1,440 points</strong>, worth ₹1,440 if redeemed as statement credit at ₹1 per point. Insurance premiums earn no points under HDFC’s terms.</p>
      </section>
    );
  }
  if (cardId === "icici-rubyx") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">₹50,000 can clear the movie gate and miss the lounge gate</h2>
        <p>If ₹50,000 qualifies within the preceding spend window, it clears the ₹25,000 BookMyShow threshold but falls ₹25,000 short of the domestic airport lounge requirement.</p>
        <p>On an eligible ₹800 ticket booking, 25% would be ₹200 before the cap. The <strong>₹150 booking limit</strong> sets the maximum discount, subject to ticket, variant and monthly limits.</p>
      </section>
    );
  }
  if (cardId === "hdfc-paytm") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What posts to your HDFC card account</h2>
        <p>In one calendar month, ₹20,000 in eligible 3% Paytm purchases reaches the 500-CashPoint cap. Another ₹10,000 in the separate 2% Paytm tier earns 200, and ₹6,000 of eligible other retail earns 60.</p>
        <p>That gives <strong>760 CashPoints</strong> before the separate spend milestone. Check your available balance and statement-redemption terms after posting.</p>
      </section>
    );
  }
  if (cardId === "hdfc-freedom") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">Why a full 10X month may still leave you short</h2>
        <p>₹50,000 of eligible 10X purchases in complete ₹200 blocks reaches the shared 2,500-point cap, assuming no narrower limit applies. At ₹0.15 per point, that represents <strong>₹375 in statement value</strong>.</p>
        <p>Starting from zero, you still need 834 more CashPoints to request statement credit. Redeeming 3,334 points would leave about <strong>₹441</strong> after one ₹50 fee and 18% GST on that fee.</p>
      </section>
    );
  }
  if (cardId === "hdfc-tata-neu-infinity") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">When the grocery cap changes your return</h2>
        <p>₹30,000 in eligible non-EMI Tata grocery purchases in one month can earn 1,500 card NeuCoins at 5%. With no other grocery rewards that month, a further eligible ₹20,000 would use the remaining 500 in the bucket. The month ends at <strong>2,000 card NeuCoins</strong>, or 4% in eligible Tata savings on the ₹50,000.</p>
        <p>This assumes the stated rate, qualifying merchant coding and no transaction rounding. It excludes any separately eligible NeuPass offer. Claim card-earned NeuCoins before using them.</p>
      </section>
    );
  }
  if (cardId === "hdfc-moneyback-plus") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What the full 10X cap is worth on your statement</h2>
        <p>₹25,000 of qualifying named-merchant purchases in complete ₹200 blocks in one calendar month reaches 2,500 CashPoints, assuming no narrower cap applies. At ₹0.20 per point, that’s <strong>₹500 before the redemption charge</strong>.</p>
        <p>One ₹50 statement-redemption fee plus 18% GST leaves <strong>₹441</strong>, or about 1.76% on that spend. This example excludes other spending, the quarterly voucher and any merchant credits or reversals.</p>
      </section>
    );
  }
  if (cardId === "hdfc-swiggy-ornge") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">Two 5% spending groups, one ceiling</h2>
        <p>₹12,000 in eligible Swiggy purchases and ₹22,000 at listed online merchants would earn ₹1,700 before the cap. The shared limit brings that to <strong>₹1,500</strong>.</p>
        <p>Another ₹8,000 in other eligible purchases would add ₹80 for a <strong>₹1,580 total</strong>. This assumes that every purchase meets its tier’s minimum, posts in the same cycle and stays eligible after refunds.</p>
      </section>
    );
  }
  if (cardId === "hdfc-tata-neu-plus") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">From a Tata purchase to usable NeuCoins</h2>
        <p>An eligible ₹5,000 non-EMI card purchase at a Tata partner can earn <strong>100 card NeuCoins</strong> at 2%, assuming the relevant cap is available. If the purchase independently qualifies for the full 5% NeuPass bonus, it can earn another 250 NeuCoins under those terms.</p>
        <p>For the 100 card-earned coins, check the claimable balance after the statement. Open NeuCard in the Tata Neu app to claim them, then use the credited coins on eligible purchases before their expiry.</p>
      </section>
    );
  }
  if (cardId === "axis-flipkart-supercoin") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What a ₹5,000 Flipkart order earns</h2>
        <p>In complete ₹100 blocks, ₹2,500 of qualifying Flipkart spend reaches the card’s per-purchase cap. A ₹5,000 eligible order still earns up to 300 additional SuperCoins with Plus, or 150 without Plus.</p>
        <p>These figures show the card award. Any SuperCoins Flipkart offers on the order follow their own terms.</p>
      </section>
    );
  }
  if (cardId === "hdfc-swiggy-blck") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What the three cashback buckets earn in one cycle</h2>
        <p>₹16,000 in eligible Swiggy orders earns ₹1,500 after the cap. ₹12,000 at listed online merchants earns ₹600, and ₹10,000 of other eligible spending earns ₹100, for a total of ₹2,200.</p>
        <p>Each purchase has to meet its bucket’s minimum. The example counts each purchase once and assumes all purchases post in the same statement cycle.</p>
      </section>
    );
  }
  if (cardId === "axis-privilege") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What ₹2.5 lakh of qualifying spend can unlock</h2>
        <p>If every purchase qualifies under both sets of terms and earns in complete ₹200 blocks, ₹2.5 lakh can earn 12,500 ordinary points and 10,000 milestone points. That’s <strong>22,500 EDGE Reward Points</strong> before redemption.</p>
        <p>This reaches the points milestone. The ₹1,770 renewal cost including 18% GST can still apply because the standard fee waiver requires ₹5 lakh in eligible annual spending. Compare actual redemption value and any redemption charge.</p>
      </section>
    );
  }

  if (cardId === "axis-iocl") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What happens after ₹5,000 of eligible fuel</h2>
        <p>Two qualifying IndianOil fills of ₹2,000 and ₹3,000 in one calendar month can earn <strong>1,000 EDGE Reward Points</strong>, worth ₹200 at Axis’s illustrative ₹0.20 per point before redemption charges. Further fuel spending in that calendar month earns no points.</p>
        <p>For the same fills in one statement cycle, a 1% surcharge would total ₹50 before GST. If both fills qualify for the waiver, that would use the whole ₹50 waiver allowance. Check your statement for the actual surcharge.</p>
      </section>
    );
  }

  if (cardId === "axis-myzone") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What two Swiggy orders and a movie can save</h2>
        <p>Two qualifying ₹600 Swiggy orders can save <strong>₹240</strong> in total. If you also qualify for District and buy two ₹325 tickets, the second-ticket discount is capped at <strong>₹200</strong>, for a combined ₹440 before any booking fees.</p>
        <p>For the standard paid card, compare the ₹590 renewal cost at 18% GST with discounts you would use anyway. The lounge visit has its own spend test, and the first-year SonyLIV offer does not establish an annual subscription saving.</p>
      </section>
    );
  }

  if (cardId === "axis-neo") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What three qualifying checkout discounts can save</h2>
        <p>A ₹600 eligible Zomato item total saves ₹120. A ₹1,200 eligible Blinkit order saves ₹120, and an ₹800 eligible Paytm recharge saves ₹40. That is <strong>₹280</strong> if each offer is available and you have a use left.</p>
        <p>Compare the savings from purchases you already plan to make against the standard ₹295 renewal cost at 18% GST. Keep the once-only utility bill cashback and spend-gated movie discount separate.</p>
      </section>
    );
  }

  if (cardId === "axis-horizon") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What changes when you book the same flight elsewhere?</h2>
        <p>A qualifying ₹8,000 direct airline booking earns <strong>400 EDGE Miles</strong>. An eligible ₹8,000 online travel agency booking earns <strong>160 EDGE Miles</strong>.</p>
        <p>For hotels, compare the price and booking conditions on Travel EDGE with other sites before counting the extra Miles. For the ₹3,540 renewal cost at 18% GST, count the Miles and lounge visits you expect to use.</p>
      </section>
    );
  }

  if (cardId === "axis-magnus") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What ₹2 lakh of eligible retail spending earns</h2>
        <p>In one calendar month, the first ₹1.5 lakh earns 9,000 EDGE Reward Points. The next ₹50,000 earns 8,750 points at 35 per ₹200 if the full amount qualifies and is within the credit-limit-based ceiling. Total: <strong>17,750 points</strong>.</p>
        <p>This example excludes Travel EDGE, UPI and other separately capped routes and assumes complete ₹200 earning blocks. At a participating partner offering 5:2, 17,750 points can convert into 7,100 partner units, subject to the transfer minimum and available quota.</p>
      </section>
    );
  }

  if (cardId === "rbl-shoprite") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What ₹10,000 of eligible groceries earns</h2>
        <p>The first ₹5,000 earns 1,000 points. The next ₹5,000 earns 50 points at the regular rate. That’s <strong>1,050 points, worth up to ₹262.50</strong> before redemption charges.</p>
        <p>This assumes complete ₹100 earning blocks within one cap period. The ₹500 annual fee is ₹590 including 18% GST before any waiver. Compare it with points you can redeem at a useful value and any movie or fuel benefits you actually use.</p>
      </section>
    );
  }

  if (cardId === "axis-cashback") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What the online tiers pay on ₹70,000</h2>
        <p>On ₹70,000 of eligible net online spending, the first ₹5,000 earns ₹100, the next ₹35,000 earns ₹1,750, and the final ₹30,000 earns ₹2,100. That’s <strong>₹3,950 before transaction rounding</strong>, or about 5.64%.</p>
        <p>At ₹80,000, the online cap limits cashback to ₹4,000, an effective rate of 5% before rounding. The standard renewal fee is ₹1,180 at 18% GST before any waiver. Compare that cost with the cashback from your usual spending.</p>
      </section>
    );
  }

  if (cardId === "bob-eterna") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What a ₹10,000 purchase earns after the cap</h2>
        <p>A qualifying ₹10,000 purchase earns <strong>1,500 points</strong> when there is enough room under the accelerated cap. Once that shared cap is used up, the same eligible purchase earns <strong>300 points</strong> at the regular rate.</p>
        <p>At the issuer’s ₹0.25 cashback value per point, that is ₹375 with room under the cap or ₹75 at the regular rate, before any redemption charges.</p>
        <p>From year two, the ₹2,499 fee is ₹2,948.82 at 18% GST before any waiver. Compare what you can actually redeem from qualifying dining, travel and online purchases with that cost. A large travel purchase can use cap room you were counting on for other purchases in the same statement.</p>
      </section>
    );
  }

  if (cardId === "kotak-811") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">How the same ₹15,000 can earn ₹100 or ₹300</h2>
        <p>One eligible ₹15,000 purchase qualifies for the billing-cycle spend threshold. The ₹100 transaction limit reduces its cashback from ₹300 to <strong>₹100</strong>.</p>
        <p>Three separate eligible ₹5,000 non-UPI purchases in the same cycle can earn <strong>₹300</strong> in total. Both examples assume the account and payment terms are met, with room under the overall cap.</p>
        <p>If you’re considering this as a first credit card, check how long the deposit will be held as collateral. For occasional online purchases, compare what you normally spend in a billing cycle with the ₹15,000 threshold before counting on any cashback.</p>
      </section>
    );
  }

  if (cardId === "au-zenith") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">Why one large utility payment can earn less</h2>
        <p>One eligible ₹18,000 utility payment outside BBPS would earn 180 points before the transaction cap. AU limits it to <strong>100 points</strong>.</p>
        <p>Two separate eligible ₹9,000 bills can earn <strong>180 points in total</strong> if both post in the same statement and there is room under the 1,000-point utility and telecom limit. Apply any redemption charges when valuing the points.</p>
      </section>
    );
  }

  if (cardId === "idfc-select") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What the same ₹10,000 earns in different categories</h2>
        <p>₹10,000 in eligible dining earns <strong>500 points</strong> at 10 per ₹200. The same amount earns <strong>150 points</strong> on other eligible retail or <strong>50 points</strong> on eligible utilities.</p>
        <p>At ₹0.25 per point, those are ₹125, ₹37.50, and ₹12.50 before any redemption fee. Each example assumes complete ₹200 earning blocks, eligible merchant codes and room under the billing-cycle credit-limit ceiling.</p>
      </section>
    );
  }

  if (cardId === "icici-emeralde") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What an overseas purchase earns and costs</h2>
        <p>An eligible foreign-currency purchase that converts to ₹20,000 can earn <strong>800 Reward Points</strong> at 4 per ₹100. A 2% forex markup adds <strong>₹400 before applicable tax</strong>.</p>
        <p>Those points would need to be worth ₹0.50 each to offset the markup alone. Check the actual redemption and exchange charges before treating the points as a saving.</p>
      </section>
    );
  }

  if (cardId === "au-lit") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What happens when the grocery feature cap fills</h2>
        <p>If ₹12,000 of grocery purchases qualify in one 30-day feature period, 5% would be ₹600 before the cap. The feature pays at most <strong>₹500</strong> for that period.</p>
        <p>If you reach that cap in all three qualifying 30-day periods, the gross feature cashback is ₹1,500 over 90 days. Subtract the price and tax shown in AU 0101. The points balance follows its own statement cycle and redemption rules.</p>
      </section>
    );
  }

  if (cardId === "hdfc-diners-black") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What 5,000 Diners Black points can cover</h2>
        <p>₹1.5 lakh of eligible base-rate spending in complete ₹150 blocks can earn 5,000 points before category caps. Those points are worth <strong>₹5,000 toward eligible flights or hotels</strong>, or up to <strong>₹1,500 as statement cashback</strong>.</p>
        <p>On an eligible ₹6,000 booking, the 70% payment limit lets you use at most 4,200 points. You pay ₹1,800 on the card and keep the other 800 points, assuming you have room under the calendar-month redemption cap.</p>
      </section>
    );
  }

  if (cardId === "icici-sapphiro") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">When the movie offer qualifies but the lounge doesn’t</h2>
        <p>If ₹50,000 qualifies in both of ICICI’s preceding spend windows, it clears the <strong>₹25,000 movie requirement</strong> and falls short of the <strong>₹75,000 domestic lounge requirement</strong>. The benefit windows can have different start and end dates, so check both before booking.</p>
        <p>At an eligible booking with two ₹350 movie tickets, the ₹500 ceiling on the second ticket gives at most ₹350 off before fees. Availability and the offer count on your issued network still matter.</p>
      </section>
    );
  }

  if (cardId === "hdfc-regalia") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What 10,000 Regalia points buy</h2>
        <p>₹5 lakh in eligible base spending in complete ₹200 blocks can earn 10,000 points before category caps and anniversary bonuses. At HDFC’s published redemption rates, that is worth <strong>₹5,000 toward eligible flights or hotels</strong>, or up to <strong>₹1,500 as statement cashback</strong> before any redemption fee.</p>
        <p>For an eligible ₹8,000 booking, the 70% points payment limit allows up to ₹5,600 in points value. You could use all 10,000 points and pay ₹3,000 by card, assuming you have enough room under the monthly redemption cap.</p>
      </section>
    );
  }

  if (cardId === "axis-flipkart") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">When one cashback cap fills before the others</h2>
        <p>Say ₹90,000 of eligible Flipkart purchases fall in one statement quarter. At 5% that comes to ₹4,500 before the cap, so you receive <strong>₹4,000</strong>. Another ₹12,000 of eligible Myntra purchases earns <strong>₹900</strong> from Myntra’s separate limit.</p>
        <p>That is <strong>₹4,900 on ₹1,02,000 of eligible spend</strong> before fees, assuming no refunds or EMI conversions. Check your statement dates before shifting a purchase to a new quarter.</p>
      </section>
    );
  }

  if (cardId === "hdfc-infinia") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What the same 5,000 Reward Points are worth</h2>
        <p>₹1.5 lakh in eligible base spending earns 5,000 points in complete ₹150 earning blocks, before category caps. At the published rates, those points can cover <strong>₹5,000 of eligible travel</strong> or up to <strong>₹1,500 against the statement balance</strong>.</p>
        <p>At a 70% points payment limit, an eligible ₹10,000 flight or hotel booking could use all 5,000 points, with ₹5,000 paid by card. The monthly redemption limit and any fees still apply. Compare the final booking price before using points.</p>
      </section>
    );
  }

  if (cardId === "axis-airtel") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">How everyday spend sets your Airtel bill cashback limit</h2>
        <p>Suppose ₹10,000 of other eligible purchases earn ₹100 in base cashback in one statement month. That sets a ₹200 Airtel bill cashback limit and a separate ₹100 utility cashback limit.</p>
        <p>On ₹1,000 of qualifying Airtel bills and ₹1,500 of qualifying utility bills through Airtel Thanks, the headline amounts are ₹250 and ₹150. After the linked caps, the total is <strong>₹400 in statement cashback</strong>, including the ₹100 base amount. This example assumes all transactions qualify and ignores refunds.</p>
        <p>Zomato, Blinkit and District Movies have separate partner-wallet offers. Their credits do not increase the statement cashback caps.</p>
      </section>
    );
  }

  if (cardId === "icici-coral") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">Movie and airport lounge access have separate spend requirements</h2>
        <p>Suppose you spent ₹30,000 in eligible purchases in the preceding spends quarter. That clears the ₹25,000 BookMyShow requirement. It falls below the separate ₹75,000 requirement for a domestic airport lounge visit.</p>
        <p>If you meet the booking terms and the ticket to which the offer applies costs ₹400 or more, the 25% discount reaches its ₹100 cap. Two successful uses at the cap would save <strong>₹200 that month</strong>.</p>
        <p>Check ICICI’s dates for the spends quarter and the benefit quarter. Railway lounges and the annual fee waiver have their own rules.</p>
      </section>
    );
  }

  if (cardId === "sbi-simplysave") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">One points cap across four everyday categories</h2>
        <p>Say you spend ₹45,000 on qualifying dining, movie, grocery and departmental store purchases in a calendar month, in complete ₹150 earning blocks and with no prior cap usage.</p>
        <p>At 10 points per ₹150, that spend earns <strong>3,000 points, worth ₹750 gross</strong> at four points per rupee for statement credit. The same spend at the base rate earns 300 points, below the 2,000-point minimum for that redemption.</p>
        <p>The 5,000-point cap is shared by all four accelerated categories. It corresponds to ₹75,000 of eligible spend in complete ₹150 blocks. Check merchant coding and any redemption fee before valuing the points.</p>
      </section>
    );
  }

  if (cardId === "axis-atlas") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">How the ₹2 lakh travel threshold changes your miles</h2>
        <p>Suppose ₹2.5 lakh of qualifying travel spend posts in one month. Axis combines eligible Travel EDGE, direct airline and eligible hotel transactions when applying the accelerated limit.</p>
        <dl className="side-sum">
          <div className="row"><dt>First ₹2 lakh at 5 EDGE Miles per ₹100</dt><dd>10,000 EDGE Miles</dd></div>
          <div className="row"><dt>Next ₹50,000 at 2 EDGE Miles per ₹100</dt><dd>1,000 EDGE Miles</dd></div>
        </dl>
        <p><strong>11,000 EDGE Miles in total.</strong> The rate drops above the threshold. A booking through a third-party travel agent may miss the accelerated tier altogether.</p>
        <p>At the issuer’s listed ₹1 per mile for travel redemption, 11,000 miles would have ₹11,000 of gross value on a qualifying booking, before the portal fee. The annual fee, transfer fees and partner conversion rates are separate. Anniversary-year tiers and milestone rewards are separate from this monthly calculation.</p>
      </section>
    );
  }

  if (cardId === "amex-mrcc") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">Two ways to earn the monthly bonus</h2>
        <p>Assume all purchases qualify for standard rewards and are made in the same calendar month, in complete ₹50 earning blocks.</p>
        <dl className="side-sum">
          <div className="row"><dt>Four purchases of ₹1,500 each, ₹6,000 total</dt><dd>120 base + 1,000 bonus = 1,120 points</dd></div>
          <div className="row"><dt>₹20,000 total, including those four purchases, with enrolment</dt><dd>400 base + 2,000 bonus = 2,400 points</dd></div>
        </dl>
        <p>One ₹20,000 purchase can meet the enrolled spend milestone, but it cannot meet the four-purchase milestone by itself. Amex lists an ₹8,000 Amazon voucher at 24,000 points. Check the redemption you would actually use before valuing the points.</p>
        <p><strong>Compare the renewal cost separately.</strong> At 18% GST, ₹4,500 becomes ₹5,310 before any waiver. The renewal waiver uses the preceding membership year. Bonus eligibility uses calendar months.</p>
      </section>
    );
  }

  if (cardId === "idfc-wow") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What zero forex and 4X rewards mean on one trip</h2>
        <p>Suppose eligible foreign-currency purchases convert to ₹40,000 in total and earn in complete ₹200 blocks. The bank adds no forex markup to those purchases. The network exchange rate still applies.</p>
        <dl className="side-sum">
          <div className="row"><dt>Points earned at 4 per ₹200</dt><dd>800 points</dd></div>
          <div className="row"><dt>Gross value at ₹0.25 per point</dt><dd>₹200</dd></div>
          <div className="row"><dt>One ₹99 redemption fee with 18% GST</dt><dd>₹116.82</dd></div>
        </dl>
        <p><strong>₹83.18 after one redemption fee</strong>, assuming the selected redemption accepts the full 800 points at the stated value. With a fixed fee per redemption, redeeming a larger balance can spread that fee over more points. Check the 24-month expiry before waiting.</p>
        <p>The deposit stays pledged while the card is secured against it. Cash withdrawals and a terminal’s offer to convert the purchase into INR have separate costs, so check them before paying.</p>
      </section>
    );
  }

  if (cardId === "sbi-simplyclick") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What 2,100 Reward Points can buy</h2>
        <p>Assume all purchases qualify, use complete ₹100 earning blocks and fall within the same calendar month with no prior cap use.</p>
        <dl className="side-sum">
          <div className="row"><dt>₹10,000 at eligible named partners</dt><dd>1,000 points</dd></div>
          <div className="row"><dt>₹20,000 on other eligible online purchases</dt><dd>1,000 points</dd></div>
          <div className="row"><dt>₹10,000 in other eligible purchases</dt><dd>100 points</dd></div>
        </dl>
        <p><strong>One ₹500 Amazon voucher, with 100 points left over</strong> at the catalogue’s 2,000-point price. The remaining points stay in your rewards account for a future redemption. This example excludes the membership fee and separate milestone vouchers.</p>
        <p>SBI’s current booklet explicitly states the 10,000-point cap for the 5X tier. An earlier booklet also lists a separate cap for the 10X tier. Check your card’s 10X terms before using that rate in a high-spend estimate.</p>
      </section>
    );
  }

  if (cardId === "hdfc-swiggy") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">Which orders earn cashback, and when the cap kicks in</h2>
        <p>On the original card, a ₹240 Swiggy order falls below the ₹249 minimum for 10%. An eligible ₹300 order earns ₹30 if there’s room in the Swiggy cap.</p>
        <p>If ₹16,000 of qualifying Swiggy purchases and ₹8,000 in qualifying online purchases settle in one billing cycle, the Swiggy tier earns ₹1,500 after its cap and the online tier earns ₹400. That’s <strong>₹1,900 in statement credit</strong> before any refunds or fees, assuming each transaction meets its tier’s minimum and there’s no earlier cap usage.</p>
        <p>The ₹1,500 Swiggy cap is shared by eligible Food Delivery, Instamart and Dineout purchases. The online tier has its own ₹1,500 cap. If you’ve migrated to ORNGE or BLCK, use the terms in your migration notice for your new card.</p>
      </section>
    );
  }

  if (cardId === "amazon-icici") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What Prime adds to the same shopping basket</h2>
        <p>Compare the same purchases with and without Prime. This example uses eligible retail purchases, eligible Amazon Pay payments and domestic purchases eligible for the base rate.</p>
        <dl className="side-sum">
          <div className="row"><dt>₹10,000 of eligible Amazon.in retail purchases</dt><dd>₹500 with Prime · ₹300 without</dd></div>
          <div className="row"><dt>₹2,000 via a qualifying Amazon Pay route</dt><dd>₹40 either way</dd></div>
          <div className="row"><dt>₹5,000 in other eligible domestic purchases</dt><dd>₹50 either way</dd></div>
        </dl>
        <p><strong>₹590 with Prime or ₹390 without, both as Amazon Pay balance.</strong> Prime adds ₹200 on this basket before membership cost. If you would pay for Prime only to earn more on this card, compare that incremental reward with the cost of the plan you would buy.</p>
        <p>Travel bookings are outside this retail example. ICICI separately announced benefits for eligible flights and hotels booked via Amazon Pay. Check the offer and route before counting a travel reward.</p>
      </section>
    );
  }

  if (cardId === "axis-ace") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">Two accelerated rates, one ₹500 limit</h2>
        <p>Suppose these eligible purchases fall in the same statement cycle. The arithmetic assumes each transaction earns a whole-rupee amount before the cap.</p>
        <dl className="side-sum">
          <div className="row"><dt>₹8,000 in listed bills via Google Pay on Android</dt><dd>₹400 at 5%</dd></div>
          <div className="row"><dt>₹5,000 at eligible Swiggy, Zomato or Ola merchants</dt><dd>₹200 at 4%</dd></div>
          <div className="row"><dt>Accelerated cashback after the shared cap</dt><dd>₹500</dd></div>
          <div className="row"><dt>₹10,000 in other eligible purchases</dt><dd>₹150 at 1.5%</dd></div>
        </dl>
        <p><strong>₹650 total cashback.</strong> The first two routes generate ₹600 before the cap. Only ₹500 counts, and the separate ₹150 still earns. Actual credit can differ because Axis rounds each transaction and adjusts for refunds.</p>
        <p>Check the payment route first. An eligible utility bill paid outside Google Pay earns zero on ACE, and the accelerated Google Pay route requires Android.</p>
      </section>
    );
  }

  if (cardId === "sbi-cashback") {
    return (
      <section id="cashback-example" className="side-box">
        <h2 className="card-review-heading">What one SBI statement can earn</h2>
        <p>₹50,000 of eligible online purchases earns ₹2,000 after the online cap. ₹10,000 of eligible store purchases earns ₹100 from the separate offline bucket.</p>
        <p><strong>₹2,100 total cashback.</strong> Unused offline allowance cannot increase the online cap. The posting date determines the cycle and returns can reverse cashback.</p>
        <p>Joining and renewal each cost ₹1,178.82 at 18% GST. At 5%, about ₹23,600 of eligible online spending covers one fee if there are no cap losses.</p>
      </section>
    );
  }

  return (
    <section id="cashback-example" className="side-box">
      <h2 className="card-review-heading">How Millennia’s two monthly caps work</h2>
      <p>Suppose ₹22,000 at named merchants and ₹8,000 on other eligible purchases settle in one calendar month. Assuming complete ₹100 blocks and no prior cap use, the 5% bucket earns 1,000 CashPoints after its cap and the 1% bucket earns 80.</p>
      <p><strong>₹1,080 gross statement-credit value.</strong> One ₹50 redemption fee plus 18% GST leaves ₹1,021 before membership charges.</p>
      <p>Eligible Amazon, Flipkart, Swiggy and Zomato purchases draw from the same 5% bucket. When that bucket fills, further purchases in it earn zero.</p>
    </section>
  );
}

export function CardReviewSources({ cardId }) {
  return (
    <section id="card-sources" className="side-box">
      <h2 className="card-review-heading">Issuer sources and card tools</h2>
      <ul>
        {details.cards[cardId].sources.map(([label, url]) => <li key={url}><a href={url}>{label}</a></li>)}
        <li><Link href="/smart-swipe">Find a card with Smart Swipe</Link></li>
        <li><Link href="/compare">Compare cards</Link></li>
        <li><Link href="/stack-builder">Build a card combination</Link></li>
      </ul>
    </section>
  );
}
