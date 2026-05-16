<template>
  <div
    ref="container"
    class="sbc-root"
  >
    <!-- Ambient background orbs -->
    <div class="bg-orb bg-orb--1" aria-hidden="true"></div>
    <div class="bg-orb bg-orb--2" aria-hidden="true"></div>
    <div class="bg-orb bg-orb--3" aria-hidden="true"></div>

    <Modal
      v-if="content"
      @click.native.self="clearContent"
      :content="content"
      :clearContent="clearContent"
    />

    <!-- Mobile floating bar -->
    <transition name="drop">
      <div v-if="inView || showPreview" class="mobile-bar md:hidden">
        <div class="logo w-14" v-html="require(`~/assets/icons/logo.svg?include`)"></div>
        <button
          class="mobile-preview-btn"
          :class="{ 'is-active': showPreview }"
          @click="!opening && togglePreview()"
        >
          <span class="mobile-preview-btn__dot" aria-hidden="true"></span>
          {{ showPreview ? 'Close Preview' : 'Live Preview' }}
        </button>
      </div>
    </transition>

    <!-- Mobile preview panel -->
    <transition name="fade">
      <Preview
        v-show="showPreview"
        class="mobile-preview-panel md:hidden"
        ref="html"
        :username="username"
        :genInfo="genInfo"
        :images="images"
        :featured="featured"
        :colors="colors"
        :primaryActions="primaryActions"
        :secondaryActions="secondaryActions"
        :PreviewMode="PreviewMode"
        :downloadVcard="downloadVcard"
        :footerCredit="footerCredit"
        :showAlert="showAlert"
        :hasLightBG="hasLightBG"
        :downloadKey="downloadKey"
        :pubKeyIsValid="pubKeyIsValid"
      />
    </transition>

    <!-- ═══════════════ HERO ═══════════════ -->
    <header class="sbc-hero">
      <div class="sbc-hero__inner">
        <div class="sbc-logo" v-html="require(`~/assets/icons/logo.svg?include`)" title="Spectrum Credit Ltd"></div>
        <div class="sbc-hero__badge">Digital Card Builder</div>
        <h1 class="sbc-hero__heading">
          There When<br><em>You Need Us.</em>
        </h1>
        <p class="sbc-hero__sub">
          Craft a beautiful, responsive HTML-based digital business card and host it anywhere in minutes.
        </p>
        <button class="sbc-btn sbc-btn--primary sbc-btn--lg" @click="create()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Create your card
        </button>
      </div>
      <div class="sbc-hero__scroll-hint" aria-hidden="true">
        <span></span>
      </div>
    </header>

    <!-- ═══════════════ MAIN LAYOUT ═══════════════ -->
    <div class="sbc-layout">

      <!-- ── LEFT: FORM ── -->
      <div class="sbc-form-col">

        <!-- STEP 1: Header Attachments -->
        <section ref="create" id="step-1" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">01</span>
            <h2 class="sbc-section__title">Header Attachments</h2>
          </div>
          <div class="sbc-section__body">
            <div class="sbc-attach-grid">
              <Attachment
                :content="images"
                type="logo"
                :resizeImage="resizeImage"
                label="Add logo"
                description="svg, png or gif"
                :showAlert="showAlert"
              />
              <Attachment
                :content="images"
                type="cover"
                :resizeImage="resizeImage"
                label="Add cover photo"
                description="svg, jpeg, png or gif"
                :showAlert="showAlert"
              />
            </div>
            <p class="sbc-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Recommended cover: 960 × 640 px (3:2 ratio)
            </p>
          </div>
        </section>

        <!-- STEP 2: Contact Information -->
        <section id="step-2" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">02</span>
            <h2 class="sbc-section__title">Contact Information</h2>
          </div>
          <div class="sbc-section__body">
            <Attachment
              :content="images"
              type="photo"
              :resizeImage="resizeImage"
              label="Add profile photo"
              description="jpeg, png or gif"
              :showAlert="showAlert"
            />
            <p class="sbc-hint" style="margin-top: 0.75rem">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Recommended profile photo: 320 × 320 px (1:1 ratio)
            </p>

            <div class="sbc-field-row" style="margin-top: 1.5rem">
              <div class="sbc-field">
                <label class="sbc-label" for="firstname">First name</label>
                <input id="firstname" class="sbc-input" spellcheck="false" type="text" v-model="genInfo.fname" autocapitalize="words" />
              </div>
              <div class="sbc-field">
                <label class="sbc-label" for="lastname">Last name</label>
                <input id="lastname" class="sbc-input" spellcheck="false" type="text" v-model="genInfo.lname" autocapitalize="words" />
              </div>
            </div>

            <div class="sbc-field">
              <label class="sbc-label" for="job-title">Job title</label>
              <input id="job-title" class="sbc-input" type="text" spellcheck="true" autocapitalize="words" v-model="genInfo.title" />
            </div>

            <div class="sbc-field">
              <label class="sbc-label" for="business-name">NRC</label>
              <input id="business-name" class="sbc-input" spellcheck="false" type="text" v-model="genInfo.biz" autocapitalize="words" />
            </div>

            <div class="sbc-field">
              <label class="sbc-label" for="business-address">Business address</label>
              <textarea id="business-address" class="sbc-textarea" :value="genInfo.addr" @input="genInfo.addr = $event.target.value" rows="3"></textarea>
            </div>

            <div class="sbc-field">
              <label class="sbc-label" for="business-description">Business description</label>
              <textarea id="business-description" class="sbc-textarea" :value="genInfo.desc" @input="genInfo.desc = $event.target.value" rows="3"></textarea>
            </div>
          </div>
        </section>

        <!-- STEP 3: Primary Actions -->
        <section id="step-3" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">03</span>
            <h2 class="sbc-section__title">Primary Actions</h2>
          </div>
          <div class="sbc-section__body">
            <draggable v-model="primaryActions" handle=".drag" animation="150" ghostClass="ghost">
              <transition-group type="transition" name="list">
                <Action
                  v-for="(item, index) in primaryActions"
                  :key="'item' + index"
                  name="primaryActions"
                  :type="primaryActions"
                  :item="item"
                  :index="index"
                  :buttonBg="colors.buttonBg.color"
                  :removeAction="removeAction"
                />
              </transition-group>
            </draggable>

            <div class="sbc-action-search" :class="{ 'has-items': primaryActions.length }">
              <div class="sbc-search-wrap">
                <svg class="sbc-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                <input
                  class="sbc-input sbc-input--search"
                  spellcheck="false"
                  type="text"
                  v-model="filterPrimary"
                  placeholder="Search actions…"
                  @keydown.esc="clearFilterActions"
                  @keypress.enter="filteredAction('filteredPrimaryActions', 'primaryActions')"
                />
              </div>
              <div class="sbc-action-chips">
                <button
                  v-for="(action, index) in filteredPrimaryActions"
                  :key="index"
                  class="sbc-chip"
                  @click="addAction('primaryActions', action.name)"
                  :title="action.name"
                  :aria-label="action.name"
                >
                  <div class="sbc-chip__icon w-5 h-5" v-html="require(`~/assets/icons/${action.icon}.svg?include`)"></div>
                  <span>{{ action.name.substr(0,1).toUpperCase() + action.name.slice(1) }}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- STEP 4: Featured Content -->
        <section id="step-5" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">04</span>
            <h2 class="sbc-section__title">Featured Content</h2>
          </div>
          <div class="sbc-section__body">
            <draggable v-model="featured" handle=".drag" animation="150" ghostClass="ghost">
              <transition-group type="transition" name="list">
                <Featured
                  v-for="(content, index) in featured"
                  :key="'content' + index"
                  :featured="featured"
                  :resizeImage="resizeImage"
                  :index="index"
                  mimetypes="image/jpeg, image/png, audio/mpeg, video/mp4, video/webm, application/pdf"
                  :showAlert="showAlert"
                />
              </transition-group>
            </draggable>

            <button class="sbc-btn sbc-btn--ghost sbc-btn--add" @click="addFeature()" aria-label="Add section">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              Add section
            </button>
            <p class="sbc-hint" style="margin-top: 1rem">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Supported: jpeg, png, mp3, mp4, webm, pdf
            </p>
          </div>
        </section>

        <!-- STEP 5: Footer Credit -->
        <!-- <section id="step-6" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">05</span>
            <h2 class="sbc-section__title">Footer Credit</h2>
          </div>
          <div class="sbc-section__body">
            <div class="sbc-toggle-row">
              <div
                class="sbc-toggle"
                :class="{ 'is-on': footerCredit }"
                tabindex="0"
                @click="footerCredit = !footerCredit"
                @keypress.space.enter.prevent="footerCredit = !footerCredit"
                role="switch"
                :aria-checked="footerCredit"
              >
                <div class="sbc-toggle__thumb"></div>
                <input type="checkbox" v-model="footerCredit" tabindex="-1" aria-hidden="true" style="display:none" />
              </div>
              <span class="sbc-toggle-label">{{ footerCredit ? 'Enabled' : 'Disabled' }}</span>
            </div>
            <p class="sbc-hint" style="margin-top: 1rem">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              Enabling this helps spread the project to more people.
            </p>
          </div>
        </section> -->

        <!-- STEP 6: Themes -->
        <section id="step-7" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">06</span>
            <h2 class="sbc-section__title">Theme</h2>
          </div>
          <div class="sbc-section__body">
            <div class="sbc-theme-picker">
              <button
                v-for="n in 3"
                :key="n"
                class="sbc-theme-btn"
                :class="{ 'is-active': theme == n }"
                @click="changeTheme(n)"
              >
                <span class="sbc-theme-btn__letter">{{ ['A','B','C'][n-1] }}</span>
                <span class="sbc-theme-btn__label">Theme {{ ['A','B','C'][n-1] }}</span>
              </button>
            </div>
          </div>
        </section>

        <!-- STEP 7: Colours -->
        <section id="step-8" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">07</span>
            <h2 class="sbc-section__title">Colours</h2>
          </div>
          <div class="sbc-section__body">
            <div class="sbc-colour-grid">
              <Colour name="logoBg" label="Header background" :colors="colors" />
              <Colour name="mainBg" label="Main background" :colors="colors" />
              <Colour name="buttonBg" label="Button background" :colors="colors" />
              <Colour name="cardBg" label="Card background" :colors="colors" />
            </div>
          </div>
        </section>

        <!-- STEP 8: Fonts -->
        <!-- <section id="step-9" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">08</span>
            <h2 class="sbc-section__title">Fonts</h2>
          </div>
          <div class="sbc-section__body">
            <div class="sbc-field">
              <label class="sbc-label" for="font-link">Web font embed code</label>
              <textarea
                id="font-link"
                class="sbc-textarea sbc-textarea--mono"
                v-model="genInfo.fontLink"
                rows="3"
                spellcheck="false"
                :placeholder='`<link href=\"https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap\" rel=\"stylesheet\">`'
              ></textarea>
            </div>
            <div class="sbc-field">
              <label class="sbc-label" for="font-css">Web font CSS rule</label>
              <input
                id="font-css"
                class="sbc-input sbc-input--mono"
                spellcheck="false"
                type="text"
                v-model="genInfo.fontCss"
                :placeholder="`font-family: 'Poppins', sans-serif;`"
              />
            </div>
            <p class="sbc-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Supports Google Fonts, Adobe Typekit, and more. Include both regular &amp; bold weights.
            </p>
          </div>
        </section> -->

        <!-- STEP 9: Analytics -->
        <!-- <section id="step-10" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">09</span>
            <h2 class="sbc-section__title">Analytics</h2>
          </div>
          <div class="sbc-section__body">
            <div class="sbc-field">
              <label class="sbc-label" for="tracking-code">Tracking code</label>
              <textarea
                id="tracking-code"
                class="sbc-textarea sbc-textarea--mono"
                v-model="genInfo.tracker"
                rows="4"
                spellcheck="false"
                placeholder="Paste your analytics tracking snippet here…"
              ></textarea>
            </div>
            <p class="sbc-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Supports Clicky, Matomo, Google Analytics, and more.
            </p>
          </div>
        </section> -->

        <!-- STEP 10: Hosting -->
        <!-- <section id="step-11" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">10</span>
            <h2 class="sbc-section__title">Hosting</h2>
          </div>
          <div class="sbc-section__body">
            <div class="sbc-field">
              <label class="sbc-label" for="hosted-url">Hosted card URL</label>
              <input
                id="hosted-url"
                class="sbc-input"
                spellcheck="false"
                type="text"
                v-model="hostedURL"
                placeholder="https://yoursite/vcard/username"
              />
            </div>
            <p class="sbc-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Only fill this in if you've already chosen a hosting location. Otherwise, skip it.
            </p>
          </div>
        </section> -->

        <Download
          :downloadCheckList="downloadCheckList"
          :downloadChecked="downloadChecked"
          :downloadPackage="downloadPackage"
        />

        <section id="bulk-download" class="sbc-section">
          <div class="sbc-section__header">
            <span class="sbc-step-num">08</span>
            <h2 class="sbc-section__title">Bulk CSV Import</h2>
          </div>
          <div class="sbc-section__body">
            <div class="sbc-field">
              <label class="sbc-label" for="bulk-csv">Upload CSV</label>
              <input
                id="bulk-csv"
                ref="bulkCsvInput"
                class="sbc-input sbc-input--hidden"
                type="file"
                accept=".csv,text/csv"
                @change="handleBulkCsvUpload"
              />
              <button class="sbc-upload-card" type="button" @click="$refs.bulkCsvInput.click()">
                <span class="sbc-upload-card__icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                </span>
                <span class="sbc-upload-card__copy">
                  <span class="sbc-upload-card__title">{{ bulkImport.fileName || 'Choose a CSV file' }}</span>
                  <span class="sbc-upload-card__subtitle">
                    {{ bulkImport.records.length ? `${bulkImport.records.length} row(s) ready for export` : 'Excel-exported CSV files are supported here.' }}
                  </span>
                </span>
                <span class="sbc-upload-card__action">{{ bulkImport.fileName ? 'Replace file' : 'Browse' }}</span>
              </button>
            </div>

            <div class="sbc-inline-actions">
              <button class="sbc-btn sbc-btn--ghost" type="button" @click="downloadBulkTemplate">
                Download CSV template
              </button>
              <button
                class="sbc-btn sbc-btn--primary"
                type="button"
                @click="downloadBulkPackage"
                :disabled="!canDownloadBulk"
                :class="{ 'sbc-btn--disabled': !canDownloadBulk }"
              >
                {{ bulkImport.exporting ? 'Building bulk ZIP...' : 'Download bulk ZIP' }}
              </button>
            </div>

            <p class="sbc-hint">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              Save your Excel sheet as CSV first. The current form acts as the shared template for every imported card.
            </p>

            <p class="sbc-code-label">Supported columns</p>
            <p class="sbc-code-block">{{ bulkTemplateColumns.join(', ') }}</p>

            <div v-if="bulkImport.fileName || bulkImport.errors.length" class="sbc-bulk-status">
              <p v-if="bulkImport.fileName">
                <strong>{{ bulkImport.fileName }}</strong>
                <span v-if="bulkImport.records.length"> • {{ bulkImport.records.length }} row(s) ready</span>
              </p>
              <p v-for="(error, index) in bulkImport.errors" :key="`bulk-error-${index}`" class="sbc-error-text">
                {{ error }}
              </p>
            </div>
          </div>
        </section>
      </div>

      <!-- ── RIGHT: LIVE PREVIEW ── -->
      <div id="preview-container" class="sbc-preview-col hidden md:block">
        <div class="sbc-preview-sticky">
          <div class="sbc-preview-device">
            <div class="sbc-preview-device__bar">
              <div class="sbc-preview-device__dots" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
              <div class="sbc-preview-device__url">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <span>yoursite/vcard/{{ username }}</span>
              </div>
              <div class="sbc-preview-device__label">PREVIEW</div>
            </div>
            <div class="sbc-preview-device__screen">
              <Preview
                ref="html"
                :username="username"
                :genInfo="genInfo"
                :images="images"
                :featured="featured"
                :colors="colors"
                :primaryActions="primaryActions"
                :secondaryActions="secondaryActions"
                :PreviewMode="PreviewMode"
                :downloadVcard="downloadVcard"
                :footerCredit="footerCredit"
                :showAlert="showAlert"
                :hasLightBG="hasLightBG"
                :downloadKey="downloadKey"
                :pubKeyIsValid="pubKeyIsValid"
              />
            </div>
          </div>
        </div>
      </div>

    </div>

    <Vcard ref="vCard" :vCard="vCard" />
    <Footer />
  </div>
</template>

<style>
/* ─── FONTS ─────────────────────────────────────────── */
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,500;12..96,700;12..96,800&family=JetBrains+Mono:wght@400;500&display=swap');

/* ─── TOKENS ─────────────────────────────────────────── */
:root {
  --sbc-bg:        #ffffff;
  --sbc-surface:   #ffffff;
  --sbc-surface-2: #f6f8ff;
  --sbc-surface-3: #eef3ff;
  --sbc-border:    rgba(49,69,154,0.12);
  --sbc-border-2:  rgba(49,69,154,0.22);
  --sbc-text:      #31459a;
  --sbc-muted:     #6373b5;
  --sbc-muted-2:   #4055a5;
  --sbc-accent:    #31459a;
  --sbc-accent-2:  #26387f;
  --sbc-accent-glow: rgba(49,69,154,0.14);
  --sbc-danger:    #f26c6c;
  --sbc-radius:    14px;
  --sbc-radius-sm: 8px;
  --sbc-font:      'Bricolage Grotesque', system-ui, sans-serif;
  --sbc-mono:      'JetBrains Mono', monospace;
  --sbc-shadow:    0 2px 24px rgba(49,69,154,0.12);
  --sbc-transition: 200ms cubic-bezier(0.4,0,0.2,1);
}

/* ─── ROOT ───────────────────────────────────────────── */
.sbc-root {
  position: relative;
  background: var(--sbc-bg);
  color: var(--sbc-text);
  font-family: var(--sbc-font);
  min-height: 100vh;
  max-width: 1100px;
  margin: 0 auto;
  overflow-x: hidden;
}

/* ─── AMBIENT ORBS ───────────────────────────────────── */
.bg-orb { display: none; }
.bg-orb--1 { width: 500px; height: 500px; top: -120px; left: -100px; background: radial-gradient(circle, rgba(49,69,154,0.15) 0%, transparent 70%); }
.bg-orb--2 { width: 400px; height: 400px; top: 60vh; right: -80px; background: radial-gradient(circle, rgba(56,120,255,0.1) 0%, transparent 70%); }
.bg-orb--3 { width: 350px; height: 350px; bottom: 10vh; left: 30%; background: radial-gradient(circle, rgba(49,69,154,0.07) 0%, transparent 70%); }

/* ─── HERO ───────────────────────────────────────────── */
.sbc-hero {
  position: relative;
  z-index: 1;
  min-height: 88vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 6rem 2.5rem 4rem;
}
.sbc-hero__inner { max-width: 640px; }
.sbc-logo { width: min(100%, 420px); margin-bottom: 2.5rem; }
.sbc-hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--sbc-accent);
  border: 1px solid rgba(49,69,154,0.3);
  background: rgba(49,69,154,0.08);
  border-radius: 100px;
  padding: 0.3rem 0.9rem;
  margin-bottom: 1.5rem;
}
.sbc-hero__heading {
  font-size: clamp(2.6rem, 6vw, 4.2rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--sbc-text);
  margin-bottom: 1.25rem;
}
.sbc-hero__heading em {
  font-style: normal;
  color: var(--sbc-accent);
}
.sbc-hero__sub {
  font-size: 1.1rem;
  line-height: 1.7;
  color: var(--sbc-muted-2);
  max-width: 500px;
  margin-bottom: 2.5rem;
}
.sbc-hero__scroll-hint {
  position: absolute;
  bottom: 2.5rem;
  left: 50%;
  transform: translateX(-50%);
}
.sbc-hero__scroll-hint span {
  display: block;
  width: 1px;
  height: 60px;
  background: linear-gradient(to bottom, rgba(49,69,154,0.6), transparent);
  margin: 0 auto;
  animation: scrollPulse 2s ease-in-out infinite;
}
@keyframes scrollPulse {
  0%, 100% { opacity: 0.3; transform: scaleY(1); }
  50%       { opacity: 1;   transform: scaleY(1.15); }
}

/* ─── LAYOUT ─────────────────────────────────────────── */
.sbc-layout {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 0;
  padding: 0 1.25rem 5rem;
}
@media (min-width: 768px) {
  .sbc-layout { grid-template-columns: 1fr 1fr; gap: 3rem; padding: 0 2rem 5rem; align-items: start; }
}

/* ─── SECTIONS ───────────────────────────────────────── */
.sbc-section {
  background: var(--sbc-surface);
  border: 1px solid var(--sbc-border);
  border-radius: var(--sbc-radius);
  margin-bottom: 1.25rem;
  overflow: hidden;
  transition: border-color var(--sbc-transition);
}
.sbc-section:focus-within {
  border-color: var(--sbc-border-2);
}
.sbc-section__header {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.1rem 1.5rem;
  border-bottom: 1px solid var(--sbc-border);
  background: var(--sbc-surface-2);
}
.sbc-step-num {
  font-size: 0.7rem;
  font-weight: 700;
  font-family: var(--sbc-mono);
  color: var(--sbc-accent);
  background: rgba(49,69,154,0.1);
  border: 1px solid rgba(49,69,154,0.25);
  border-radius: 6px;
  padding: 0.15rem 0.45rem;
  letter-spacing: 0.05em;
}
.sbc-section__title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--sbc-text);
  letter-spacing: -0.01em;
}
.sbc-section__body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}
#step-8 {
  position: relative;
  z-index: 10;
  overflow: visible;
}
#step-8 .sbc-section__body {
  overflow: visible;
}

/* ─── FIELDS ─────────────────────────────────────────── */
.sbc-field { display: flex; flex-direction: column; gap: 0.45rem; }
.sbc-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.sbc-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--sbc-muted-2);
  letter-spacing: 0.02em;
}
.sbc-label--flex { display: flex; justify-content: space-between; align-items: center; }
.sbc-input, .sbc-textarea {
  background: var(--sbc-surface-3);
  border: 1px solid var(--sbc-border);
  border-radius: var(--sbc-radius-sm);
  color: var(--sbc-text);
  font-family: var(--sbc-font);
  font-size: 0.9rem;
  padding: 0.7rem 1rem;
  width: 100%;
  transition: border-color var(--sbc-transition), box-shadow var(--sbc-transition);
  outline: none;
  appearance: none;
}
.sbc-input:hover, .sbc-textarea:hover { border-color: var(--sbc-border-2); }
.sbc-input:focus, .sbc-textarea:focus {
  border-color: rgba(49,69,154,0.5);
  box-shadow: 0 0 0 3px rgba(49,69,154,0.08);
}
.sbc-input::placeholder, .sbc-textarea::placeholder { color: var(--sbc-muted); }
.sbc-textarea { resize: vertical; line-height: 1.6; }
.sbc-input--mono, .sbc-textarea--mono { font-family: var(--sbc-mono); font-size: 0.8rem; }
.sbc-input--search { padding-left: 2.5rem; }

/* ─── HINT ───────────────────────────────────────────── */
.sbc-input--hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.sbc-upload-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 1rem 1.1rem;
  border-radius: var(--sbc-radius-sm);
  border: 1px dashed rgba(49,69,154,0.35);
  background:
    radial-gradient(circle at top left, rgba(49,69,154,0.12), transparent 42%),
    rgba(255,255,255,0.025);
  color: var(--sbc-text);
  text-align: left;
  transition: border-color var(--sbc-transition), transform var(--sbc-transition), background var(--sbc-transition);
}
.sbc-upload-card:hover {
  border-color: rgba(49,69,154,0.65);
  transform: translateY(-1px);
  background:
    radial-gradient(circle at top left, rgba(49,69,154,0.18), transparent 46%),
    rgba(255,255,255,0.04);
}
.sbc-upload-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 0.9rem;
  background: rgba(49,69,154,0.12);
  color: var(--sbc-accent);
  flex-shrink: 0;
}
.sbc-upload-card__copy {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
}
.sbc-upload-card__title {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--sbc-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.sbc-upload-card__subtitle {
  font-size: 0.78rem;
  color: var(--sbc-muted);
}
.sbc-upload-card__action {
  margin-left: auto;
  padding: 0.45rem 0.8rem;
  border-radius: 999px;
  border: 1px solid rgba(49,69,154,0.28);
  background: rgba(49,69,154,0.08);
  color: var(--sbc-accent);
  font-size: 0.74rem;
  font-weight: 700;
  white-space: nowrap;
}
.sbc-hint {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  font-size: 0.78rem;
  color: var(--sbc-muted);
  line-height: 1.5;
}
.sbc-hint svg { flex-shrink: 0; margin-top: 1px; }
.sbc-code-label {
  margin-top: 1rem;
  margin-bottom: 0.45rem;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--sbc-muted-2);
}
.sbc-code-block {
  margin: 0;
  padding: 0.85rem 1rem;
  border-radius: var(--sbc-radius-sm);
  background: rgba(255,255,255,0.03);
  border: 1px solid var(--sbc-border);
  color: var(--sbc-muted-2);
  font-family: var(--sbc-mono);
  font-size: 0.76rem;
  line-height: 1.6;
  word-break: break-word;
}
.sbc-inline-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1rem;
  margin-bottom: 1rem;
}
.sbc-bulk-status {
  margin-top: 1rem;
  padding: 0.9rem 1rem;
  border-radius: var(--sbc-radius-sm);
  border: 1px solid var(--sbc-border);
  background: rgba(255,255,255,0.03);
  color: var(--sbc-muted-2);
}
.sbc-error-text {
  margin-top: 0.5rem;
  color: var(--sbc-danger);
}

/* ─── VALIDITY BADGE ─────────────────────────────────── */
.sbc-validity-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.72rem;
  font-weight: 600;
  border-radius: 100px;
  padding: 0.15rem 0.55rem;
}
.sbc-validity-badge.is-valid  { background: rgba(49,69,154,0.12); color: var(--sbc-accent); border: 1px solid rgba(49,69,154,0.3); }
.sbc-validity-badge.is-invalid { background: rgba(242,108,108,0.12); color: var(--sbc-danger); border: 1px solid rgba(242,108,108,0.3); }

/* ─── BUTTONS ────────────────────────────────────────── */
.sbc-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--sbc-font);
  font-weight: 700;
  border: none;
  cursor: pointer;
  border-radius: var(--sbc-radius-sm);
  transition: all var(--sbc-transition);
  outline: none;
  text-decoration: none;
}
.sbc-btn--primary {
  background: var(--sbc-accent);
  color: #ffffff;
  padding: 0.85rem 1.75rem;
  font-size: 0.95rem;
  box-shadow: 0 4px 20px rgba(49,69,154,0.3);
}
.sbc-btn--primary:hover { background: #4055a5; box-shadow: 0 6px 28px rgba(49,69,154,0.45); transform: translateY(-1px); }
.sbc-btn--lg { padding: 1rem 2rem; font-size: 1rem; border-radius: var(--sbc-radius-sm); }
.sbc-btn--ghost {
  background: transparent;
  border: 1px solid var(--sbc-border-2);
  color: var(--sbc-muted-2);
  padding: 0.65rem 1.2rem;
  font-size: 0.85rem;
}
.sbc-btn--ghost:hover { border-color: var(--sbc-accent); color: var(--sbc-accent); background: rgba(49,69,154,0.06); }
.sbc-btn--add { width: 100%; justify-content: center; border-style: dashed; }
.sbc-btn--disabled,
.sbc-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  pointer-events: none;
  box-shadow: none;
  transform: none;
}

/* ─── ACTION SEARCH + CHIPS ──────────────────────────── */
.sbc-action-search.has-items { padding-top: 1rem; border-top: 1px solid var(--sbc-border); margin-top: 0.25rem; }
.sbc-search-wrap { position: relative; }
.sbc-search-icon { position: absolute; left: 0.85rem; top: 50%; transform: translateY(-50%); color: var(--sbc-muted); pointer-events: none; }
.sbc-action-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.85rem;
}
.sbc-chip {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: var(--sbc-surface-3);
  border: 1px solid var(--sbc-border);
  border-radius: 100px;
  padding: 0.35rem 0.8rem 0.35rem 0.5rem;
  font-family: var(--sbc-font);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--sbc-muted-2);
  cursor: pointer;
  transition: all var(--sbc-transition);
  outline: none;
}
.sbc-chip:hover { border-color: var(--sbc-accent); color: var(--sbc-text); background: rgba(49,69,154,0.07); }
.sbc-chip__icon { width: 18px; height: 18px; flex-shrink: 0; }

/* ─── TOGGLE ─────────────────────────────────────────── */
.sbc-toggle-row { display: flex; align-items: center; gap: 1rem; }
.sbc-toggle {
  position: relative;
  width: 52px;
  height: 28px;
  background: var(--sbc-surface-3);
  border: 1px solid var(--sbc-border-2);
  border-radius: 100px;
  cursor: pointer;
  transition: all var(--sbc-transition);
  flex-shrink: 0;
}
.sbc-toggle.is-on { background: var(--sbc-accent); border-color: var(--sbc-accent); box-shadow: 0 0 16px rgba(49,69,154,0.3); }
.sbc-toggle__thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 20px;
  height: 20px;
  background: white;
  border-radius: 50%;
  box-shadow: 0 1px 4px rgba(0,0,0,0.3);
  transition: transform var(--sbc-transition);
}
.sbc-toggle.is-on .sbc-toggle__thumb { transform: translateX(24px); }
.sbc-toggle-label { font-size: 0.9rem; font-weight: 600; color: var(--sbc-muted-2); }

/* ─── THEME PICKER ───────────────────────────────────── */
.sbc-theme-picker { display: flex; gap: 0.75rem; flex-wrap: wrap; }
.sbc-theme-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  background: var(--sbc-surface-3);
  border: 2px solid var(--sbc-border);
  border-radius: var(--sbc-radius-sm);
  padding: 0.85rem 1.25rem;
  cursor: pointer;
  transition: all var(--sbc-transition);
  outline: none;
  color: var(--sbc-muted-2);
}
.sbc-theme-btn:hover { border-color: var(--sbc-border-2); color: var(--sbc-text); }
.sbc-theme-btn.is-active { border-color: var(--sbc-accent); color: var(--sbc-accent); background: rgba(49,69,154,0.08); box-shadow: 0 0 16px rgba(49,69,154,0.15); }
.sbc-theme-btn__letter { font-size: 1.4rem; font-weight: 800; line-height: 1; }
.sbc-theme-btn__label { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; }

/* ─── COLOUR GRID ────────────────────────────────────── */
.sbc-colour-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

/* ─── ATTACH GRID ────────────────────────────────────── */
.sbc-attach-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

/* ─── LIVE PREVIEW (RIGHT COL) ───────────────────────── */
.sbc-preview-col { position: relative; }
.sbc-preview-sticky {
  position: sticky;
  top: 1.5rem;
  padding-top: 0;
}
.sbc-preview-device {
  background: #ffffff;
  border: 1px solid var(--sbc-border-2);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 24px 80px rgba(49,69,154,0.16), 0 0 0 1px rgba(49,69,154,0.08);
  margin-top: 1.5rem;
}
.sbc-preview-device__bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 1rem;
  background: var(--sbc-surface-2);
  border-bottom: 1px solid var(--sbc-border);
}
.sbc-preview-device__dots { display: flex; gap: 6px; }
.sbc-preview-device__dots span {
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--sbc-surface-3);
}
.sbc-preview-device__url {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: var(--sbc-surface-3);
  border-radius: 6px;
  padding: 0.3rem 0.7rem;
  font-family: var(--sbc-mono);
  font-size: 0.72rem;
  color: var(--sbc-muted);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.sbc-preview-device__label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--sbc-accent);
  background: rgba(49,69,154,0.1);
  border: 1px solid rgba(49,69,154,0.25);
  border-radius: 4px;
  padding: 0.15rem 0.45rem;
}
.sbc-preview-device__screen {
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: var(--sbc-surface-3) transparent;
}

/* ─── MOBILE BAR ─────────────────────────────────────── */
.mobile-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 30;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1.25rem;
  background: rgba(255,255,255,0.94);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--sbc-border);
}
.mobile-preview-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: var(--sbc-accent);
  color: #ffffff;
  border: none;
  border-radius: var(--sbc-radius-sm);
  font-family: var(--sbc-font);
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.55rem 1.1rem;
  cursor: pointer;
  transition: all var(--sbc-transition);
}
.mobile-preview-btn.is-active { background: var(--sbc-surface-3); color: var(--sbc-muted-2); }
.mobile-preview-btn__dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: rgba(49,69,154,0.4);
  animation: livePulse 1.8s ease-in-out infinite;
}
.mobile-preview-btn.is-active .mobile-preview-btn__dot { animation: none; background: var(--sbc-muted); }
@keyframes livePulse { 0%,100% { opacity:0.4; } 50% { opacity: 1; } }

/* ─── MOBILE PREVIEW PANEL ───────────────────────────── */
.mobile-preview-panel {
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 20;
  border: none;
  border-radius: 0;
  overflow-y: auto;
}

/* ─── TRANSITIONS ────────────────────────────────────── */
.drop-enter-active, .drop-leave-active { transition: transform 0.3s ease, opacity 0.3s ease; }
.drop-enter, .drop-leave-to { transform: translateY(-100%); opacity: 0; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter, .fade-leave-to { opacity: 0; }
.list-enter-active, .list-leave-active { transition: all 0.25s ease; }
.list-enter, .list-leave-to { opacity: 0; transform: translateX(-8px); }
.ghost { opacity: 0.35; }
</style>

<script>
  import Modal from '@/components/Modal'
  import Attachment from '@/components/Attachment'
  import Action from '@/components/Action'
  import Featured from '@/components/Featured'
  import Colour from '@/components/Colour'
  import Preview from '@/components/Preview'
  import Download from '@/components/Download'
  import Footer from '@/components/Footer'
  import Cropper from '@/components/Cropper'
  import Vcard from '@/components/Vcard'
  import JSZip from 'jszip'
  import draggable from 'vuedraggable'
  import { saveAs } from 'file-saver'
  import QRCode from '!!raw-loader!~/static/qrcode.min.js'
  import Theme1 from '!!raw-loader!~/assets/styles/T1.min.css'
  import Theme2 from '!!raw-loader!~/assets/styles/T2.min.css'
  import Theme3 from '!!raw-loader!~/assets/styles/T3.min.css'
  import { mapState, mapActions } from 'vuex'

  export default {
    components: {
      Cropper,
      Modal,
      Attachment,
      Action,
      Featured,
      Colour,
      Preview,
      Download,
      Footer,
      Vcard,
      draggable,
    },

    data() {
      return {
        downloadCheckList: [
          {
            label: 'I did not attach any link or file that will cause any risk to the user',
            checked: false,
          },
          {
            label: 'I have verified that all the links are working correctly',
            checked: false,
          },
          {
            label: 'I have removed all unused fields and sections',
            checked: false,
          },
        ],
        images: {
          logo: { url: null, blob: null, ext: null, mime: null, resized: null },
          photo: { url: null, blob: null, ext: null, mime: null, resized: null },
          cover: { url: null, blob: null, ext: null, mime: null, resized: null },
        },
        colors: {
          logoBg: { color: `#ffffff`, openPalette: false },
          mainBg: { color: `#ffffff`, openPalette: false },
          buttonBg: { color: `#31459a`, openPalette: false },
          cardBg: { color: `#fff`, openPalette: false },
        },
        genInfo: {
          fname: null,
          lname: null,
          pronouns: null,
          title: null,
          biz: null,
          addr: null,
          desc: null,
          key: null,
          tracker: null,
          fontLink: null,
          fontCss: null,
        },
        primaryActions: [],
        filterPrimary: '',
        secondaryActions: [],
        filterSecondary: '',
        actions: {
          primaryActions: [
            { name: 'Mobile', icon: 'call', href: 'tel:', placeholder: '+XX XXXXX XXXXX', value: null, label: 'Mobile number', order: 0, isURL: 0 },
            { name: 'Office', icon: 'call', href: 'tel:', placeholder: '+XX XXXXX XXXXX', value: null, label: 'Office number', order: 1, isURL: 0 },
            { name: 'Home', icon: 'call', href: 'tel:', placeholder: '+XX XXXXX XXXXX', value: null, label: 'Home number', order: 2, isURL: 0 },
            { name: 'SMS', icon: 'sms', href: 'sms:', placeholder: '+XX XXXXX XXXXX', value: null, label: 'SMS mobile number', order: 3, isURL: 0 },
            { name: 'Email', icon: 'email', href: 'mailto:', placeholder: 'info@example.com', value: null, label: 'Email address', order: 4 },
            { name: 'Website', icon: 'website', placeholder: 'https://example.com', value: null, label: 'Website URL', order: 5, isURL: 1 },
            { name: 'Store', icon: 'store', placeholder: 'https://example.com/storeID', value: null, label: 'Online Store URL', order: 6, isURL: 1 },
            { name: 'Location', icon: 'location', placeholder: 'https://osm.org/go/location', value: null, label: 'Map location URL', order: 7, isURL: 1 },
            { name: 'Signal', icon: 'signal', href: 'https://signal.me/#p/', placeholder: '+XXXXXXXXXXXX', value: null, label: 'Signal number with country code (no spaces)', order: 8, isURL: 1 },
            { name: 'Telegram', icon: 'telegram', href: 'https://t.me/', placeholder: 'username', value: null, label: 'Telegram username', order: 9, isURL: 1 },
            { name: 'Matrix', icon: 'matrix', href: 'https://matrix.to/#/', placeholder: '@username:matrix.org', value: null, label: 'Matrix userID', order: 10, isURL: 1 },
            { name: 'WhatsApp', icon: 'whatsapp', href: 'https://wa.me/', hrefEnd: `?text=${encodeURIComponent('Hello, I would like to learn about your Loan Product.')}`, placeholder: '+XXXXXXXXXXXX', value: null, label: 'WhatsApp number with country code', order: 11, isURL: 1 },
            { name: 'Messenger', icon: 'messenger', href: 'https://m.me/', placeholder: 'username', value: null, label: 'Messenger username', order: 12, isURL: 1 },
            { name: 'Skype', icon: 'skype', href: 'skype:', hrefEnd: '?chat', placeholder: 'username', value: null, label: 'Skype username', order: 13, isURL: 1 },
            { name: 'Line', icon: 'line', href: 'https://line.me/ti/p/', placeholder: 'LINE ID', value: null, label: 'Line profile ID', order: 14, isURL: 1 },
            { name: 'Viber', icon: 'viber', href: 'viber://chat?number=', placeholder: 'XX XXXXX XXXXX', value: null, label: 'Viber mobile number', order: 15, isURL: 1 },
            { name: 'WeChat', icon: 'wechat', href: 'weixin://dl/chat?', placeholder: 'WeChat ID', value: null, label: 'WeChat profile ID', order: 16, isURL: 1 },
            { name: 'Calendar', icon: 'calendar', placeholder: 'https://example.com/calendarID', value: null, label: 'Calendar URL', order: 17, isURL: 1 },
            { name: 'XMPP', icon: 'xmpp', href: 'xmpp:', placeholder: 'XMPP ID', value: null, label: 'XMPP ID', order: 18, isURL: 1 },
          ],
          secondaryActions: [],
        },
        featured: [
          { title: 'Section title', content: [] },
        ],
        hostedURL: null,
        footerCredit: true,
        PreviewMode: true,
        content: null,
        inView: false,
        showPreview: false,
        scrollPos: null,
        opening: false,
        bulkImport: {
          fileName: null,
          records: [],
          errors: [],
          exporting: false,
        },
      }
    },

    computed: {
      ...mapState(['theme']),
      bulkTemplateColumns() {
        return [
          'first_name',
          'last_name',
          'pronouns',
          'title',
          'business',
          'address',
          'description',
          'mobile',
          'office',
          'home',
          'sms',
          'email',
          'website',
          'store',
          'location',
          'signal',
          'telegram',
          'matrix',
          'whatsapp',
          'messenger',
          'skype',
          'line',
          'viber',
          'wechat',
          'calendar',
          'xmpp',
          'hosted_url',
          'public_key',
          'username',
        ]
      },
      getFullname() {
        let fn = this.genInfo.fname
        let ln = this.genInfo.lname
        return (fn + ln).length ? `${fn ? fn : ''}${ln ? ' ' + ln : ''}` : null
      },
      pubKeyIsValid() {
        if (this.genInfo.key) {
          if (!this.genInfo.key.match(/^(-----BEGIN PGP PUBLIC KEY BLOCK-----)/)) return false
          if (!this.genInfo.key.match(/(-----END PGP PUBLIC KEY BLOCK-----)$/)) return false
          return true
        } else return false
      },
      downloadChecked() {
        return this.downloadCheckList.filter((e) => e.checked).length == 3
      },
      canDownloadBulk() {
        return this.downloadChecked && this.bulkImport.records.length > 0 && !this.bulkImport.exporting
      },
      username() {
        return this.getFullname
          ? this.getFullname.toLowerCase().replace(/\W+/g, '')
          : 'username'
      },
      orderedPrimaryActions() {
        return this.actions.primaryActions.sort((a, b) =>
          a.order > b.order ? 1 : a.order < b.order ? -1 : 0
        )
      },
      filteredPrimaryActions() {
        return this.orderedPrimaryActions.filter((e) =>
          e.name.toLowerCase().includes(this.filterPrimary.toLowerCase())
        )
      },
      orderedSecondaryActions() {
        return this.actions.secondaryActions.sort((a, b) =>
          a.name.localeCompare(b.name)
        )
      },
      filteredSecondaryActions() {
        return this.orderedSecondaryActions.filter((e) =>
          e.name.toLowerCase().includes(this.filterSecondary.toLowerCase())
        )
      },
      vCard() {
        const getNumber = (type) => {
          let no = this.primaryActions
            .map((e) => (e.name == type ? e.value : null))
            .filter((e) => e)[0]
          return no ? no.replace(/\s/g, '') : null
        }
        let email = this.primaryActions
          .map((e) => (e.name == 'Email' ? e.value : null))
          .filter((e) => e)[0]
        let website = this.primaryActions
          .map((e) => (e.name == 'Website' ? e.value : null))
          .filter((e) => e)[0]
        let actions = [
          ...this.primaryActions,
          ...this.secondaryActions.map((e) => ({ ...e, isURL: 1 })),
        ]
        let urls = actions
          .map((e) => {
            if (e.isURL && e.value) {
              return {
                title: e.name,
                url: this.getActionUrl(e),
              }
            }
            return false
          })
          .filter((e) => e)

        let note = this.genInfo.desc ? this.genInfo.desc.replace(/[\r\n]+/gm, '') : null
        let key = this.pubKeyIsValid ? window.btoa(this.genInfo.key) : null
        let randomNumber = Math.floor(100000000 + Math.random() * 900000)
        return {
          fn: this.genInfo.fname,
          ln: this.genInfo.lname,
          title: this.genInfo.title,
          org: this.genInfo.biz,
          addr: this.genInfo.addr,
          cell: getNumber('Mobile'),
          work: getNumber('Office'),
          home: getNumber('Home'),
          sms: getNumber('SMS'),
          email,
          hostedURL: this.hostedURL,
          website,
          urls,
          key,
          note,
          uid: `EnBizCard-${randomNumber}`,
        }
      },
    },

    methods: {
      ...mapActions(['changeTheme']),
      togglePreview() {
        this.opening = true
        let c = this.$refs.container
        if (this.showPreview) {
          c.classList.remove('overflow-y-hidden', 'h-screen')
          window.scrollTo(0, this.scrollPos)
          this.opening = false
        } else {
          this.scrollPos = window.scrollY
          setTimeout(() => {
            c.classList.add('overflow-y-hidden', 'h-screen')
            this.opening = false
          }, 400)
        }
        this.showPreview = !this.showPreview
      },
      checkView() {
        let e = this.$refs.create
        if (e) {
          let top = e.getBoundingClientRect().top
          this.inView = this.showPreview ? true : top < 0
        }
      },
      clearContent() {
        this.content = null
      },
      create() {
        this.$refs.create.scrollIntoView({ behavior: 'smooth' })
      },
      getTitle(e) {
        return (e || 'product-image').toLowerCase().split(' ').join('_')
      },
      getWhatsAppHref(e) {
        const message = 'Hello, I would like to learn about your Loan Product.'
        const text = encodeURIComponent(message)
        const rawValue = (e.value || '').trim()

        if (/^https?:\/\//i.test(rawValue)) {
          try {
            const url = new URL(rawValue)
            url.searchParams.set('text', message)
            return url.toString()
          } catch (error) {
            // Fall through and treat the value as a phone number.
          }
        }

        const number = rawValue.replace(/[^\d]/g, '')
        return `https://wa.me/${number}?text=${text}`
      },
      getActionUrl(e) {
        if (e.name === 'WhatsApp') return this.getWhatsAppHref(e)
        return (e.href ? e.href : '') + e.value + (e.hrefEnd ? e.hrefEnd : '')
      },
      addFeature() {
        this.featured.push({ title: 'Section title', content: [] })
      },
      hasLightBG(e) {
        let hex = this.colors[e].color
        hex = hex.slice(1)
        if (hex.length === 3) {
          hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2]
        }
        let r = parseInt(hex.slice(0, 2), 16)
        let g = parseInt(hex.slice(2, 4), 16)
        let b = parseInt(hex.slice(4, 6), 16)
        const brightness = Math.round(
          (parseInt(r) * 299 + parseInt(g) * 587 + parseInt(b) * 114) / 1000
        )
        return brightness > 125 ? true : false
      },
      showAlert(content) {
        this.content = content
      },
      clearFilterActions() {
        this.filterPrimary = this.filterSecondary = ''
      },
      filteredAction(filterType, actionType) {
        if (this[filterType].length) this.addAction(actionType, this[filterType][0].name)
        this.clearFilterActions()
      },
      addAction(type, name) {
        let index = this.actions[type].findIndex((e) => e.name === name)
        this[type].push(this.actions[type][index])
        this.actions[type].splice(index, 1)
        this.clearFilterActions()
      },
      removeAction(type, index) {
        this.actions[type].unshift(this[type][index])
        this[type].splice(index, 1)
      },
      async handleBulkCsvUpload(event) {
        const file = event.target.files && event.target.files[0]
        this.bulkImport.fileName = file ? file.name : null
        this.bulkImport.records = []
        this.bulkImport.errors = []

        if (!file) return

        try {
          const text = await file.text()
          const { headers, rows } = this.parseCsv(text)
          const { records, errors } = this.buildBulkRecords(headers, rows)
          this.bulkImport.records = records
          this.bulkImport.errors = errors
          if (!records.length && !errors.length) {
            this.bulkImport.errors = ['No usable rows were found in the CSV file.']
          }
        } catch (error) {
          this.bulkImport.errors = ['The CSV file could not be read. Please confirm it is saved as plain CSV.']
        }
      },
      parseCsv(text) {
        const rows = []
        let row = []
        let value = ''
        let insideQuotes = false

        for (let i = 0; i < text.length; i++) {
          const char = text[i]
          const next = text[i + 1]

          if (char === '"') {
            if (insideQuotes && next === '"') {
              value += '"'
              i++
            } else {
              insideQuotes = !insideQuotes
            }
          } else if (char === ',' && !insideQuotes) {
            row.push(value)
            value = ''
          } else if ((char === '\n' || char === '\r') && !insideQuotes) {
            if (char === '\r' && next === '\n') i++
            row.push(value)
            rows.push(row)
            row = []
            value = ''
          } else {
            value += char
          }
        }

        if (value.length || row.length) {
          row.push(value)
          rows.push(row)
        }

        const cleanedRows = rows
          .map((currentRow) => currentRow.map((cell) => cell.trim()))
          .filter((currentRow) => currentRow.some((cell) => cell.length))

        return {
          headers: cleanedRows[0] || [],
          rows: cleanedRows.slice(1),
        }
      },
      normalizeBulkHeader(value) {
        return (value || '')
          .toString()
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '_')
          .replace(/^_+|_+$/g, '')
      },
      getBulkValue(row, aliases) {
        for (const alias of aliases) {
          if (row[alias]) return row[alias]
        }
        return null
      },
      buildBulkRecords(headers, rows) {
        const normalizedHeaders = headers.map(this.normalizeBulkHeader)
        const errors = []
        const records = []
        const usedUsernames = new Set()
        const actionColumns = {
          Mobile: ['mobile', 'cell', 'phone_mobile'],
          Office: ['office', 'work', 'office_phone', 'work_phone'],
          Home: ['home', 'home_phone'],
          SMS: ['sms'],
          Email: ['email', 'email_address'],
          Website: ['website', 'site', 'url'],
          Store: ['store', 'store_url'],
          Location: ['location', 'map', 'map_url'],
          Signal: ['signal'],
          Telegram: ['telegram'],
          Matrix: ['matrix'],
          WhatsApp: ['whatsapp'],
          Messenger: ['messenger', 'facebook_messenger'],
          Skype: ['skype'],
          Line: ['line'],
          Viber: ['viber'],
          WeChat: ['wechat'],
          Calendar: ['calendar'],
          XMPP: ['xmpp'],
        }

        rows.forEach((cells, index) => {
          const rowNumber = index + 2
          const row = normalizedHeaders.reduce((result, header, headerIndex) => {
            if (header) result[header] = cells[headerIndex] || ''
            return result
          }, {})

          if (!Object.values(row).some((value) => value && value.trim().length)) return

          const genInfo = {
            fname: this.getBulkValue(row, ['first_name', 'firstname', 'fname']),
            lname: this.getBulkValue(row, ['last_name', 'lastname', 'lname', 'surname']),
            pronouns: this.getBulkValue(row, ['pronouns']),
            title: this.getBulkValue(row, ['title', 'job_title', 'position']),
            biz: this.getBulkValue(row, ['business', 'biz', 'company', 'organization', 'organisation']),
            addr: this.getBulkValue(row, ['address', 'addr', 'business_address']),
            desc: this.getBulkValue(row, ['description', 'desc', 'business_description']),
            key: this.getBulkValue(row, ['public_key', 'pgp_key', 'key']),
          }

          const primaryActions = Object.keys(actionColumns)
            .map((actionName) => {
              const value = this.getBulkValue(row, actionColumns[actionName])
              if (!value) return null
              return this.createActionValue(actionName, value)
            })
            .filter((action) => action)

          const fullname = `${genInfo.fname || ''} ${genInfo.lname || ''}`.trim()
          if (!fullname && !primaryActions.length) {
            errors.push(`Row ${rowNumber} was skipped because it does not contain a name or any action values.`)
            return
          }

          records.push({
            rowNumber,
            username: this.createBulkUsername(
              this.getBulkValue(row, ['username', 'slug']),
              fullname || this.getBulkValue(row, ['email', 'mobile']) || `card-${index + 1}`,
              usedUsernames
            ),
            hostedURL: this.getBulkValue(row, ['hosted_url', 'hostedurl', 'url_hosted']),
            genInfo,
            primaryActions,
          })
        })

        return { records, errors }
      },
      createActionValue(name, value) {
        const action = [...this.primaryActions, ...this.actions.primaryActions].find(
          (item) => item.name === name
        )
        return action ? { ...action, value } : null
      },
      slugifyValue(value) {
        return (value || 'card')
          .toString()
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '')
      },
      createBulkUsername(preferred, fallback, usedUsernames) {
        let base = this.slugifyValue(preferred || fallback || 'card')
        if (!base) base = 'card'
        let username = base
        let suffix = 2

        while (usedUsernames.has(username)) {
          username = `${base}${suffix}`
          suffix++
        }

        usedUsernames.add(username)
        return username
      },
      downloadBulkTemplate() {
        const rows = [
          this.bulkTemplateColumns,
          [
            'Jane',
            'Doe',
            'she/her',
            'Account Manager',
            'Spectrum Credit',
            '123 Main Street',
            'Relationship manager',
            '+264811234567',
            '',
            '',
            '',
            'jane@example.com',
            'https://example.com',
            '',
            '',
            '',
            'janedoe',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            '',
            'janedoe',
          ],
        ]

        const csv = rows
          .map((row) =>
            row
              .map((value) => `"${(value || '').toString().replace(/"/g, '""')}"`)
              .join(',')
          )
          .join('\r\n')

        let blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
        saveAs(window.URL.createObjectURL(blob), 'digital-business-card-template.csv')
      },
      downloadVcard() {
        let blob = new Blob([this.$refs.vCard.$refs.vCard.innerText], { type: 'text/plain' })
        saveAs(window.URL.createObjectURL(blob), `${this.username}.vcf`)
      },
      downloadKey() {
        let blob = new Blob([this.genInfo.key], { type: 'text/plain' })
        saveAs(window.URL.createObjectURL(blob), `${this.getFullname}'s public key.asc`)
      },
      async resizeImage(type, mime, index1, index2) {
        let vm = this
        let reader = new FileReader()
        let file
        if (index2 >= 0) {
          if (type == 'image') {
            file = await this.featured[index1].content[index2].file
          } else if (type == 'music') {
            file = await this.featured[index1].content[index2].cover
          } else if (type == 'product') {
            file = await this.featured[index1].content[index2].image.file
          }
        } else {
          file = await this.images[type].blob
        }
        let canvas = document.createElement('canvas')
        let ctx = canvas.getContext('2d')
        let img = document.createElement('img')
        let maxWidth, maxHeight
        reader.onload = (e) => {
          img.src = e.target.result
          img.onload = () => {
            if (type == 'photo') {
              canvas.width = canvas.height = 320
            } else {
              if (type == 'logo') {
                maxWidth = 960
                maxHeight = 192
              } else {
                maxWidth = maxHeight = 960
              }
              let width = img.width
              let height = img.height
              if (width > maxWidth) { height *= maxWidth / width; width = maxWidth }
              if (height > maxHeight) { width *= maxHeight / height; height = maxHeight }
              canvas.width = width
              canvas.height = height
            }
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
            canvas.toBlob(
              (blob) => {
                let image = new File([blob], type, { type: mime })
                if (index2 >= 0) {
                  if (type == 'image') vm.featured[index1].content[index2].file = image
                  else if (type == 'music') vm.featured[index1].content[index2].cover = image
                  else if (type == 'product') vm.featured[index1].content[index2].image.file = image
                } else {
                  vm.images[type].resized = image
                }
              },
              mime,
              0.8
            )
          }
        }
        reader.readAsDataURL(file)
      },
      getTrackingCode() {
        const tracker = this.genInfo?.tracker
        if (!tracker) return null
        const regex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi
        const matches = tracker.match(regex)
        if (!matches || !matches.length) return null
        const temp = document.createElement('div')
        temp.innerHTML = tracker
        return temp
      },
      getThemeCss() {
        switch (this.theme) {
          case 1: return Theme1
          case 2: return Theme2
          case 3: return Theme3
          default: return Theme1
        }
      },
      waitForPreviewRender() {
        return new Promise((resolve) => {
          setTimeout(resolve, 250)
        })
      },
      buildHtmlDocument() {
        let el = new DOMParser().parseFromString(
          this.$refs.html.$refs.html.outerHTML,
          'text/html'
        )

        let styleLink = document.createElement('link')
        styleLink.rel = 'stylesheet'
        styleLink.href = './style.min.css'
        el.querySelector('head').appendChild(styleLink)

        let qrcode = document.createElement('script')
        qrcode.src = './qrcode.min.js'
        el.querySelector('body').appendChild(qrcode)

        let modals = document.createElement('script')
        modals.innerText =
          'let m=document.getElementById("modal"),c=document.getElementById("close"),ki=document.getElementById("keyView"),cv=document.getElementById("copyView"),curl=document.getElementById("copyURL"),qrv=document.getElementById("qrView"),qr=document.getElementById("qr"),s=document.getElementById("share"),sqr=document.getElementById("showQR"),sk=document.getElementById("showKey");function tC(e){"2rem"==e.style.top?(e.style.visibility="visible",e.style.top="0px",e.style.opacity=1):(e.style.top="2rem",e.style.opacity=0,setTimeout(()=>{e.style.visibility="hidden"},200))}function dN(e){e.style.display="none"}window.addEventListener("load",()=>{document.querySelector("#topActions").style.display="flex",qr.innerHTML=new QRCode({content:window.location.href,container:"svg-viewbox",join:!0,ecl:"L",padding:0}).svg()}),navigator.canShare?s.addEventListener("click",()=>{navigator.share({title:document.title,text:"You can view my Digital Business Card here:",url:window.location.href})}):s.addEventListener("click",()=>{tC(m),cv.style.display="flex",dN(qrv),ki&&dN(ki)}),sqr.addEventListener("click",()=>{tC(m),qrv.style.display="block",dN(cv),ki&&dN(ki)}),sk&&sk.addEventListener("click",()=>{tC(m),ki&&(ki.style.display="flex"),dN(cv),dN(qrv)}),c.addEventListener("click",()=>tC(m)),curl.addEventListener("click",async()=>{let e=curl.querySelectorAll(".iconColor")[1];await navigator.clipboard.writeText(window.location.href).then(t=>{e.innerText="Copied",setTimeout(()=>{e.innerText="Copy URL"},1e3)})});'
        el.querySelector('body').appendChild(modals)

        let mediaHandler = document.createElement('script')
        mediaHandler.innerText =
          'let pC=document.querySelectorAll(".pCtrl"),pP=document.querySelectorAll(".playPause"),srcs=document.querySelectorAll(".source");srcs.forEach(e=>{e.style.pointerEvents="none",e.removeAttribute("controls")}),pC.forEach((e,l)=>{e.style.display="flex";let r=e.querySelector(".currentTime"),s=e.querySelector(".seekBar"),t=e.querySelector(".playPause"),a=t.querySelector(".play"),c=t.querySelector(".pause");srcs[l].addEventListener("timeupdate",()=>{let e=srcs[l].currentTime,t=100/srcs[l].duration*e;s.value=t,100==t&&(s.value=0,a.style.display="block",c.style.display="none");let o=Math.floor(e/60),y=Math.floor(e%60);o.toString().length<2&&(o="0"+o),y.toString().length<2&&(y="0"+y),r.value=o+":"+y}),s.addEventListener("change",()=>{srcs[l].currentTime=srcs[l].duration*(parseInt(s.value)/100)}),t.addEventListener("click",()=>{srcs[l].paused?(srcs.forEach((e,r)=>{l!=r&&(e.paused||e.pause())}),pP.forEach((e,l)=>{let r=e.querySelector(".play"),s=e.querySelector(".pause");r.style.display="block",s.style.display="none"}),srcs[l].play(),a.style.display="none",c.style.display="block"):(srcs[l].pause(),c.style.display="none",a.style.display="block")})});'
        if (this.featured.length) el.querySelector('body').appendChild(mediaHandler)

        let tracker = this.getTrackingCode()
        if (tracker) {
          while (tracker.firstChild) {
            el.head.appendChild(tracker.firstChild)
          }
        }

        return `<!DOCTYPE html>${el.documentElement.outerHTML}`
      },
      addCurrentCardToZip(zip, username, name) {
        const folder = zip.folder(username)
        folder.file('index.html', this.buildHtmlDocument())
        folder.file('style.min.css', this.getThemeCss())
        folder.file('qrcode.min.js', QRCode)
        folder.file(`${username}.vcf`, this.$refs.vCard.$refs.vCard.innerText)

        for (const key in this.images) {
          if (this.images[key].url) {
            folder.file(`${key}.${this.images[key].ext}`, this.images[key].resized)
          }
        }

        let hasFeaturedContent = this.featured.filter((item) => item.content.length).length
        if (hasFeaturedContent) {
          this.featured.forEach((section) => {
            section.content.forEach((item) => {
              if (item.contentType == 'media') {
                folder.folder('media').file(`${this.getTitle(item.title)}.${item.ext}`, item.file)
                if (item.type.match(/music|document/gi) && !item.info) {
                  folder.folder('media').file(`${this.getTitle(item.title)}.${item.coverExt}`, item.cover)
                }
              } else if (item.contentType == 'product' && item.image) {
                folder.folder('media').file(`${this.getTitle(item.image.title)}.${item.image.ext}`, item.image.file)
              }
            })
          })
        }

        if (this.pubKeyIsValid) {
          folder.file(`${name}'s public key.asc`, this.genInfo.key)
        }
      },
      getEditorSnapshot() {
        return {
          genInfo: { ...this.genInfo },
          primaryActions: this.primaryActions.map((action) => ({ ...action })),
          secondaryActions: this.secondaryActions.map((action) => ({ ...action })),
          hostedURL: this.hostedURL,
          PreviewMode: this.PreviewMode,
        }
      },
      restoreEditorSnapshot(snapshot) {
        this.genInfo = { ...snapshot.genInfo }
        this.primaryActions = snapshot.primaryActions.map((action) => ({ ...action }))
        this.secondaryActions = snapshot.secondaryActions.map((action) => ({ ...action }))
        this.hostedURL = snapshot.hostedURL
        this.PreviewMode = snapshot.PreviewMode
      },
      mergeBulkActions(baseActions, importedActions) {
        const actionMap = new Map()
        baseActions.forEach((action) => {
          actionMap.set(action.name, { ...action })
        })
        importedActions.forEach((action) => {
          actionMap.set(action.name, { ...action })
        })
        return Array.from(actionMap.values()).sort((a, b) => a.order - b.order)
      },
      applyBulkRecord(baseSnapshot, record) {
        this.genInfo = {
          ...baseSnapshot.genInfo,
          ...Object.fromEntries(
            Object.entries(record.genInfo).filter(([, value]) => value !== null && value !== '')
          ),
        }
        this.primaryActions = this.mergeBulkActions(baseSnapshot.primaryActions, record.primaryActions)
        this.secondaryActions = baseSnapshot.secondaryActions.map((action) => ({ ...action }))
        this.hostedURL = record.hostedURL || baseSnapshot.hostedURL
      },
      async downloadPackage() {
        if (!this.downloadChecked) return

        this.PreviewMode = false
        try {
          await this.$nextTick()
          await this.waitForPreviewRender()
          const zip = new JSZip()
          const name = this.getFullname || this.username
          this.addCurrentCardToZip(zip, this.username, name)
          const blob = await zip.generateAsync({ type: 'blob' })
          saveAs(blob, `${name}'s Digital Business Card.zip`)
        } finally {
          this.PreviewMode = true
        }
      },
      async downloadBulkPackage() {
        if (!this.canDownloadBulk) return

        const snapshot = this.getEditorSnapshot()
        const baseSnapshot = this.getEditorSnapshot()
        this.bulkImport.exporting = true
        this.PreviewMode = false

        try {
          const zip = new JSZip()

          for (const record of this.bulkImport.records) {
            this.applyBulkRecord(baseSnapshot, record)
            await this.$nextTick()
            await this.waitForPreviewRender()
            const name = this.getFullname || record.username
            this.addCurrentCardToZip(zip, record.username, name)
          }

          const blob = await zip.generateAsync({ type: 'blob' })
          saveAs(blob, `Digital Business Cards (${this.bulkImport.records.length}).zip`)
        } finally {
          this.restoreEditorSnapshot(snapshot)
          this.bulkImport.exporting = false
        }
      },
    },

    mounted() {
      window.addEventListener('scroll', this.checkView)
      window.onbeforeunload = () => {
        return 'Your work will be lost.'
      }
    },

    beforeDestroy() {
      window.removeEventListener('scroll', this.checkView)
    },
  }
</script>
