import { Link } from "@tanstack/solid-router";

export function Cla() {
  return (
    <>
      <p>
        This Contributor License Agreement ("CLA") sets the terms under which you contribute code, documentation or
        other material ("Contribution") to Meshpool Bot. By submitting a Contribution, or by signing this CLA, you
        accept these terms for that Contribution and for every Contribution you submit later.
      </p>
      <h2>1. Copyright licence</h2>
      <p>
        You grant Meshpool sp. z o.o. and everyone who receives Meshpool Bot a perpetual, worldwide, non-exclusive,
        royalty-free, irrevocable copyright licence to reproduce, prepare derivative works of, display, perform,
        sublicense and distribute your Contribution and such derivative works.
      </p>
      <h2>2. Patent licence</h2>
      <p>
        You grant Meshpool sp. z o.o. and everyone who receives Meshpool Bot a perpetual, worldwide, non-exclusive,
        royalty-free, irrevocable patent licence to make, use, sell, offer to sell, import and otherwise transfer your
        Contribution, where this licence applies only to patent claims you can license that are necessarily infringed by
        your Contribution alone or by its combination with the project.
      </p>
      <h2>3. What you keep</h2>
      <p>
        You keep the copyright in your Contribution. This CLA does not transfer ownership; it grants the licences above.
        You may use your Contribution for any other purpose.
      </p>
      <h2>4. Your promises</h2>
      <p>
        You confirm that each Contribution is your original work, or that you have the right to submit it under this
        CLA. If your employer has rights in the work you create, you confirm that you have permission to make the
        Contribution, or that your employer has waived those rights for it.
      </p>
      <h2>5. No warranty</h2>
      <p>
        You submit each Contribution as it is, without warranties or conditions of any kind, unless the law requires
        otherwise.
      </p>
      <h2>6. How to sign</h2>
      <p>
        Send a signed copy to <a href="mailto:licenses@openbot.run">licenses@openbot.run</a>, or accept the CLA when the
        project asks for it on a pull request. The <Link to="/commercial-license">commercial licence</Link> and the{" "}
        <Link to="/terms">terms and conditions</Link> explain how the software itself is licensed.
      </p>
    </>
  );
}
