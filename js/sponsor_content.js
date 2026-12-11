class SponsorContent extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
      <div id="conference_sponsors" class="container">
        <div class="row mb-5">
          <div class="col-lg-10 text-white h2 mb-0">
            Conference Sponsors
          </div>
          <br/>
          <div class="col-lg-4">
            <br/>
            Learn about becoming a free sponsor by visiting <a href="https://jchampionsconf.com/sponsors.html">https://jchampionsconf.com/sponsors.html.</a>
          </div>
        </div>
        <div class="row align-items-center">

          <div class="col-md-6 col-lg-4 mb-5 text-center" data-aos="fade" data-aos-delay="100">
            <a href="https://www.the-main-thread.com" target="_blank"><img src="images/sponsor_banner.png" alt="The Main Thread" class="img-fluid"></a>
          </div>

          <div class="col-md-6 col-lg-4 mb-5 text-center" data-aos="fade" data-aos-delay="200">
            <a href="https://foojay.io/" target="_blank"><img src="images/promotional/foojay-community-partner.svg" alt="foojay.io" class="img-fluid" style="max-width: 80%;"></a>
          </div>

          <div class="col-md-6 col-lg-4 mb-5 text-center" data-aos="fade" data-aos-delay="200">
            <a href="https://www.jug.ch/" target="_blank"><img src="images/promotional/jug_ch_logo.svg" alt="jug.ch" class="img-fluid" style="max-width: 80%;"></a>
          </div>

          <div class="col-md-6 col-lg-4 mb-5 text-center" data-aos="fade" data-aos-delay="200">
            <a href="https://gluonhq.com/" target="_blank"><img src="https://gluonhq.com/images/migrated/Gluon_combined_logo.png" alt="gluonhq.com" class="img-fluid" style="max-width: 80%;"></a>
          </div>

          <div class="col-md-6 col-lg-4 mb-5 text-center" data-aos="fade" data-aos-delay="200">
            <a href="https://www.youtube.com/@coffeesoftware" target="_blank"><img src=" https://yt3.googleusercontent.com/yIgD13XPfPuEcQPEcFSZB8Jw3r2-oBrOZi12MlZsutrmuV6QUEK6NKrhsPNZxcNFEzsu47ahzA=w2560-fcrop64=1,00005a57ffffa5a8-k-c0xffffffff-no-nd-rj" alt="Coffee + Software" class="img-fluid" style="max-width: 80%;"></a>
          </div>

          <div class="col-md-6 col-lg-4 mb-5 text-center" data-aos="fade" data-aos-delay="200">
            <a href="https://gsjug.org/" target="_blank"><img src="images/promotional/GSJUG_SocialMedia.png" alt="GSJUG" class="img-fluid" style="max-width: 80%;"></a>
          </div>

          <div class="col-md-6 col-lg-4 mb-5 text-center" data-aos="fade" data-aos-delay="200">
            <a href="https://dubjug.org/" target="_blank"><img src="images/promotional/DubJUG_Character_.png" alt="DubJUG" class="img-fluid" style="max-width: 80%;"></a>
          </div>
          
          <div class="col-md-6 col-lg-4 mb-5 text-center" data-aos="fade" data-aos-delay="200">
            <a href="https://www.axelix.io/" target="_blank"><img src="images/promotional/logo-axelix-labs.png" alt="Axelix Labs" class="img-fluid" style="max-width: 80%;"></a>
          </div>
          
          <div class="col-md-6 col-lg-4 mb-5 text-center" data-aos="fade" data-aos-delay="200">
            <a href="https://java-ocp-course-gift.mystrikingly.com/" target="_blank"><img src="images/promotional/vincent_logo.png" alt="Vincent Vauban" class="img-fluid" style="max-width: 80%;"></a>
          </div>

        </div>
      </div>
    `;
    }
}
customElements.define('sponsor-div', SponsorContent);
