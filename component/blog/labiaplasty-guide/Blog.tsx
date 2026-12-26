import BlogLayout from "../shared/BlogLayout";
import {
  BlogImage,
  CheckItem,
  CheckList,
  Disclaimer,
  Faq,
  Intro,
  Section,
  Text,
  TextLink,
} from "../shared/parts";
import { info } from "./info";
import OptionsTable from "./OptionsTable";

export default function Blog() {
  return (
    <BlogLayout info={info}>
      <Intro>
        <Text>
          Labiaplasty is surgery to reduce the size or alter the shape of the
          labia minora. The inner lips of the vulva. It is performed for two
          broad reasons: physical discomfort such as rubbing, chafing or pain
          during exercise and sex, and appearance concerns. The right first step
          is always an assessment, not a booking, because a good proportion of
          women who enquire turn out not to need surgery at all.
        </Text>
        <Text>
          That may sound like an odd thing for a clinic to say. But we are a
          gynaecology clinic rather than a cosmetic surgery chain, and our job
          is to give you an honest answer about your own anatomy, not a package.
        </Text>
      </Intro>

      <Section number={1} title="What labiaplasty is, and what it is not">
        <Text>
          Labiaplasty (sometimes called labial reduction) removes a portion of
          tissue from the labia minora to shorten or reshape them. It is a
          day-case procedure, usually completed in under two hours, and it is
          different from procedures that add volume rather than remove it.
        </Text>
        <Text>
          It is not a “designer vagina”, it does not tighten the vagina, and it
          does not improve sexual function in any guaranteed way. Anyone
          promising you a particular look or a particular outcome is
          overstepping what surgery can deliver.
        </Text>
      </Section>

      <Section number={2} title="What normal labia actually look like">
        <Text>
          Labia vary enormously. In length, in thickness, in colour, in how far
          they extend beyond the labia majora, and in symmetry, and asymmetry is
          extremely common and not a medical problem. There is no standard size,
          and no objective measurement that defines “too long”. Even the
          clinical scales used in research are descriptive tools, not diagnostic
          thresholds.
        </Text>
        <Text>
          Two things distort our sense of what is normal. First, the images many
          women compare themselves with are frequently filtered, digitally
          altered, or show the results of previous surgery. Second, pornography
          and social media tend to present a narrow, usually post-surgical or
          edited appearance as the default. If you have looked at yourself and
          concluded something is wrong, it is worth asking what you were
          comparing yourself with.
        </Text>
        <Text>
          This matters most for younger women. The labia continue developing
          through puberty into early adulthood, and UK guidance, including from
          the RCOG, is that labiaplasty should not normally be performed under
          the age of 18, because operating on tissue that is still changing
          risks an unstable result and further operations. Teenagers who feel
          self-conscious generally need accurate information and reassurance,
          not a surgeon.
        </Text>
      </Section>

      <Section number={3} title="When enlarged labia are a genuine clinical issue">
        <Text>
          “Labial hypertrophy” is the medical term for enlarged labia. Many
          women with it have no symptoms at all. When symptoms do occur, they
          tend to be physical and quite specific:
        </Text>
        <CheckList>
          <CheckItem>
            Persistent rubbing or chafing, especially in tight clothing or
            activewear
          </CheckItem>
          <CheckItem>
            Discomfort or pain during cycling, running, horse riding or gym work
          </CheckItem>
          <CheckItem>
            Pain during sex (dyspareunia), or tissue that catches, twists or
            gets pinched
          </CheckItem>
          <CheckItem>
            Difficulty keeping the area clean, or recurrent irritation and
            infections
          </CheckItem>
          <CheckItem>
            Self-consciousness significant enough to affect daily life,
            relationships or exercise
          </CheckItem>
        </CheckList>
        <Text>
          It is also important that other conditions are excluded before anyone
          starts talking about surgery. Lichen sclerosus, vulval dermatoses,
          Bartholin’s cysts, chronic infection and skin conditions can all cause
          discomfort, altered appearance or both, and they need a proper
          diagnosis and medical treatment first. Occasionally, what looks like
          hypertrophy is something else entirely.
        </Text>
        <Text>
          If you recognise the physical symptoms above, or you have discomfort
          you cannot explain, see a specialist for an examination. Our{" "}
          <TextLink href="/general-gynaecology">general gynaecology service</TextLink>{" "}
          covers assessment of vulval symptoms, and a diagnosis is the sensible
          starting point.
        </Text>
      </Section>

      <Section number={4} title="Your options, side by side">
        <BlogImage
          src="/assets/blog/labiaplasty-guide/options-steps.webp"
          alt="Three steps: conversation, examination and appointment"
        />
        <OptionsTable />
        <Text>
          The honest summary: filler adds, surgery subtracts. If your labia
          minora are long enough to cause rubbing or to bother you, no
          injectable treatment will shorten them. You can read more about the
          non-surgical side of our practice on our{" "}
          <TextLink href="/aesthetic-gynaecology/non-surgical">aesthetic gynaecology treatments page</TextLink>.
        </Text>
      </Section>

      <Section number={5} title="What labiaplasty surgery involves">
        <Text>
          Most labiaplasty is performed as a day case, under local anaesthetic
          with or without sedation, or under general anaesthetic. The choice
          depends on the technique, the amount of tissue involved and your
          preferences.
        </Text>
        <Text>
          There are two main approaches. <b>Edge or trim resection</b> removes a
          strip from the free edge of the labia, giving the surgeon precise
          control over the final contour. <b>Wedge resection</b> removes a
          V-shaped section from the most protuberant part and preserves the
          natural edge, which can give a very discreet scar but relies more on
          good blood supply for healing. Both are effective, and the right one
          for you depends on the shape, thickness, pigmentation and symmetry of
          your anatomy, as well as factors like smoking, which affects healing.
          Incisions are closed with dissolvable stitches.
        </Text>
        <Text>
          No surgeon should operate without examining you in person first, and
          no reputable clinic should book surgery from photographs alone.
        </Text>
      </Section>

      <Section number={6} title="Labiaplasty recovery: what to expect week by week">
        <BlogImage
          src="/assets/blog/labiaplasty-guide/recovery-at-home.webp"
          alt="Woman resting on a sofa at home with a book"
        />
        <Text>
          Recovery is usually straightforward, but it is not instant.
        </Text>
        <CheckList>
          <CheckItem>
            <b>First few days:</b> mild pain and swelling, managed with ordinary
            painkillers and ice packs; light spotting is common, so wear a pad.
            Wash with lukewarm water only, keep the area dry, wear loose
            clothing and avoid constipation.
          </CheckItem>
          <CheckItem>
            <b>First week or two:</b> most women return to desk-based work
            within a few days. Swelling begins to settle.
          </CheckItem>
          <CheckItem>
            <b>Weeks two to six:</b> gradually return to normal activity. Avoid
            sex, tampons, swimming, cycling, running and strenuous exercise for
            around four to six weeks.
          </CheckItem>
          <CheckItem>
            <b>Two to six months:</b> swelling continues to resolve and the
            final result becomes assessable at around three to six months. Early
            appearances are not the finished article. Judging your result at two
            weeks will only cause unnecessary worry.
          </CheckItem>
        </CheckList>
        <Text>
          Pregnancy and childbirth later on can affect the result, and reduction
          is generally regarded as a one-off, long-lasting procedure.
        </Text>
      </Section>

      <Section number={7} title="Risks and realistic expectations">
        <Text>
          Every operation carries risk, and it is a red flag if a clinic glosses
          over them. For labiaplasty these include bleeding, bruising or
          haematoma, infection, wound separation, scarring or scar discomfort,
          altered or reduced sensation, asymmetry, ongoing pain, pain during
          sex, and the possibility of needing revision surgery. Complication
          rates in published series are generally low, but they are not zero,
          and smokers and women with pre-existing sexual pain tend to have
          higher rates.
        </Text>
        <Text>
          Sensation is usually preserved, but no surgeon can guarantee this, and
          no surgeon can guarantee a specific appearance. If you are seeking
          surgery because of distress about your appearance that feels out of
          proportion, or if you have body dysmorphic disorder, surgery is
          unlikely to resolve it, and a responsible clinician will say so and
          may suggest other support first.
        </Text>
      </Section>

      <Section number={8} title="Labiaplasty and the NHS">
        <Text>
          Labiaplasty is not routinely available on the NHS. It is classed as
          cosmetic when there is no functional problem, and NHS funding is
          generally restricted to cases with documented physical symptoms or
          specific conditions, for example significant congenital abnormality,
          repair after significant trauma, or removal of cancerous tissue. Where
          funding is considered at all, individual integrated care boards apply
          their own criteria and may require an Individual Funding Request. The
          NHS website sets out the general position on{" "}
          <TextLink href="https://www.nhs.uk/tests-and-treatments/cosmetic-procedures/cosmetic-surgery/labiaplasty/">labiaplasty (vulval surgery)</TextLink>.
        </Text>
        <Text>
          If you are seeking NHS treatment, your GP is the right starting point,
          and it helps to describe your symptoms in functional terms rather than
          appearance terms, because that is what the criteria assess.
        </Text>
      </Section>

      <Section number={9} title="How to choose a safe provider">
        <BlogImage
          src="/assets/blog/labiaplasty-guide/consultation-room.webp"
          alt="Bright, private consultation room"
        />
        <Text>
          A short checklist worth applying to any clinic, including ours:
        </Text>
        <CheckList>
          <CheckItem>
            <b>GMC-registered specialist</b> performing the surgery, with
            relevant gynaecological or plastic surgery training, check the
            register yourself.
          </CheckItem>
          <CheckItem>
            <b>A regulated clinical setting</b> with proper facilities for
            anaesthesia and aftercare.
          </CheckItem>
          <CheckItem>
            <b>An in-person examination</b> before any decision, with your
            history taken properly and other conditions excluded.
          </CheckItem>
          <CheckItem>
            <b>An honest conversation</b> about whether surgery is in your
            interests, including if the answer is no.
          </CheckItem>
          <CheckItem>
            <b>Written information and a cooling-off period.</b> The RCOG is
            explicit that, given the irreversibility of labiaplasty, you should
            not consent at your first appointment.
          </CheckItem>
          <CheckItem>
            <b>Clear aftercare</b>, including out-of-hours contact and who to
            speak to if something goes wrong.
          </CheckItem>
        </CheckList>
        <Text>
          Be cautious of any clinic that quotes a price before examining you,
          offers surgery on the same day as a first consultation, or shows you
          heavily edited results.
        </Text>
      </Section>

      <Section number={10} title="What happens at a consultation with us">
        <BlogImage
          src="/assets/blog/labiaplasty-guide/consultation.webp"
          alt="Clinician talking with a patient during a consultation"
        />
        <Text>
          Our first appointment is a conversation and an examination, not a
          sales meeting. We take a full history, including your symptoms,
          general health, previous pregnancies and any skin conditions, then
          examine you gently and explain what we find. We will tell you if we
          think your anatomy is within normal range and nothing needs doing, and
          we will explain what non-surgical measures might help.
        </Text>
        <Text>
          If surgery is appropriate, we discuss the technique we recommend and
          why, the risks specific to you, the recovery, and the alternatives.
          You go away with written information and time to think. Nothing is
          booked on the day.
        </Text>
        <Text>
          We see patients at our{" "}
          <TextLink href="/location">London Harley Street and Leeds clinics</TextLink>,
          with Manchester available; for women elsewhere in the UK we can start
          with an e-consultation and arrange a face-to-face assessment before
          any treatment. Care is 100% confidential, all our specialists are
          GMC-registered, and we respond to enquiries within 24 hours. You can{" "}
          <TextLink href="/book-appointment">book a consultation</TextLink> or{" "}
          <TextLink href="/contact">contact the team</TextLink> with questions
          first.
        </Text>
      </Section>

      <Section title="Frequently asked questions">
        <Faq question="Is labiaplasty painful?" open>
          The procedure itself is not painful, because the area is fully numbed
          with local anaesthetic or you are under sedation or general
          anaesthetic. Afterwards, most women describe mild soreness and
          swelling for a few days, managed with ordinary painkillers and ice
          packs. Discomfort usually settles within the first week.
        </Faq>
        <Faq question="How long is labiaplasty recovery?">
          Most women return to desk-based work within a few days and feel
          comfortable in loose clothing within a week or two. Swelling takes
          longer than you might expect, around six weeks to settle
          substantially, with the final result assessable at three to six
          months. Avoid sex, tampons, swimming and strenuous exercise for four
          to six weeks.
        </Faq>
        <Faq question="Can I get labiaplasty on the NHS?">
          Only in restricted circumstances. Labiaplasty is not routinely funded
          because it is considered cosmetic when there is no functional problem.
          NHS funding may be considered where there is a documented physical
          reason, such as significant congenital abnormality, significant
          trauma, or cancer-related surgery, and each integrated care board
          applies its own criteria.
        </Faq>
        <Faq question="What age can you have labiaplasty?">
          UK guidance, including from the RCOG, is that labiaplasty should not
          normally be performed under the age of 18, because the labia are still
          developing and operating early risks an unstable result and further
          surgery. Even above 18, the first step is assessment and reassurance
          rather than a booking.
        </Faq>
        <Faq question="Will it affect sensation or sex?">
          Sensation is usually preserved, and many women report improved comfort
          during sex once rubbing and catching have been addressed. However,
          altered or reduced sensation is a recognised risk, as is pain during
          sex, and no surgeon can guarantee that your sensation will be
          unchanged. This is one of the things we discuss in detail before you
          decide.
        </Faq>
        <Faq question="Does filler work instead of surgery?">
          Not as a substitute for reduction. Hyaluronic acid filler can restore
          volume or improve symmetry in the labia majora, and it is temporary
          and reversible, but it cannot make large labia minora smaller. If your
          symptoms come from excess tissue, surgery is the only option that
          removes it.
        </Faq>
      </Section>

      <Disclaimer>
        This article is general information and is not a substitute for
        individual medical advice. Labia come in every shape and size, and most
        concerns are normal; if you are experiencing discomfort or distress,
        please speak to a qualified clinician about your own circumstances.
        Reviewed by our GMC-registered gynaecologists.
      </Disclaimer>
    </BlogLayout>
  );
}
