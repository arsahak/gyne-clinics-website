import BlogLayout from "../shared/BlogLayout";
import {
  CheckItem,
  CheckList,
  Conclusion,
  Intro,
  Section,
  Text,
} from "../shared/parts";
import { info } from "./info";

export default function Blog() {
  return (
    <BlogLayout info={info}>
      <Intro>
        <Text>
          Choosing the right contraception is one of the most important
          decisions you can make for your reproductive health. With numerous
          options available today, understanding the benefits, effectiveness,
          and potential side effects of each method can help you make an
          informed choice that fits your lifestyle and health needs.
        </Text>
      </Intro>

      <Section number={1} title="Long-Acting Reversible Contraception (LARC)">
        <Text>
          LARC methods are the most effective forms of contraception available,
          with failure rates of less than 1%. These methods don’t require daily
          attention and can last for several years.
        </Text>
        <CheckList>
          <CheckItem>
            Intrauterine Device (IUD) - Copper or Hormonal: Lasts 3-10 years
            depending on type, over 99% effective
          </CheckItem>
          <CheckItem>
            Contraceptive Implant (Nexplanon): Small rod inserted under skin of
            upper arm, lasts 3 years, 99.9% effective
          </CheckItem>
          <CheckItem>
            Contraceptive Injection (Depo-Provera): Given every 12 weeks, 94-99%
            effective with perfect use
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={2} title="Short-Acting Hormonal Methods">
        <Text>
          These methods require regular daily or weekly use but offer the
          advantage of being quickly reversible if you decide to conceive.
        </Text>
        <CheckList>
          <CheckItem>
            Combined Oral Contraceptive Pill: Contains estrogen and
            progesterone, 91-99% effective, taken daily
          </CheckItem>
          <CheckItem>
            Progesterone-Only Pill (Mini-Pill): Suitable for breastfeeding and
            those who can’t take estrogen, must be taken same time daily
          </CheckItem>
          <CheckItem>
            Contraceptive Patch: Changed weekly, releases hormones through skin,
            91-99% effective
          </CheckItem>
          <CheckItem>
            Vaginal Ring (NuvaRing): Inserted monthly, releases hormones
            locally, 91-99% effective
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={3} title="Barrier Methods">
        <Text>
          Barrier methods prevent sperm from reaching the egg and offer
          protection against sexually transmitted infections (STIs).
        </Text>
        <CheckList>
          <CheckItem>
            Male Condoms: 82-98% effective, protect against STIs, no hormones
          </CheckItem>
          <CheckItem>
            Female Condoms: 79-95% effective, can be inserted hours before sex
          </CheckItem>
          <CheckItem>
            Diaphragm with Spermicide: 88-94% effective, requires fitting by
            healthcare provider
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={4} title="Emergency Contraception">
        <Text>
          Emergency contraception is available if regular contraception fails or
          wasn’t used. It’s most effective when taken as soon as possible after
          unprotected sex.
        </Text>
        <CheckList>
          <CheckItem>
            Emergency Contraceptive Pill (Morning After Pill): Levonorgestrel
            effective up to 72 hours, ulipristal acetate up to 120 hours
          </CheckItem>
          <CheckItem>
            Copper IUD: Can be inserted up to 5 days after unprotected sex, most
            effective emergency contraception (99%)
          </CheckItem>
        </CheckList>
      </Section>

      <Section number={5} title="Choosing the Right Method">
        <Text>
          The best contraceptive method depends on several factors including
          your age, medical history, lifestyle, and future fertility plans.
          Consider these questions when making your decision:
        </Text>
        <CheckList>
          <CheckItem>
            Do you want children in the future? If so, when?
          </CheckItem>
          <CheckItem>
            How effective does your contraception need to be?
          </CheckItem>
          <CheckItem>
            Can you remember to take a pill daily?
          </CheckItem>
          <CheckItem>
            Do you have any medical conditions that might affect your choice?
          </CheckItem>
          <CheckItem>
            Do you need protection against STIs?
          </CheckItem>
          <CheckItem>
            How do you feel about hormonal contraception?
          </CheckItem>
        </CheckList>
      </Section>

      <Conclusion>
        Every woman’s contraceptive needs are unique. At GyneClinics, we offer
        comprehensive contraception counseling to help you find the method that
        best suits your individual circumstances. Our specialists will discuss
        all options with you, taking into account your medical history,
        lifestyle, and preferences. Book a consultation today to discuss your
        contraceptive options in a confidential, supportive environment.
      </Conclusion>
    </BlogLayout>
  );
}
