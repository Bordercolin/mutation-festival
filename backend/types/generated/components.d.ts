import type { Schema, Struct } from '@strapi/strapi';

export interface ComponentsButton extends Struct.ComponentSchema {
  collectionName: 'components_components_buttons';
  info: {
    description: '';
    displayName: 'Button';
  };
  attributes: {
    openNewPage: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    path: Schema.Attribute.String & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    type: Schema.Attribute.Enumeration<['primary', 'secondary', 'tertiary']> &
      Schema.Attribute.DefaultTo<'primary'>;
  };
}

export interface ComponentsCta extends Struct.ComponentSchema {
  collectionName: 'components_components_ctas';
  info: {
    description: '';
    displayName: 'CTA';
  };
  attributes: {
    openNewPage: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    path: Schema.Attribute.String;
    title: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<['primary', 'secondary', 'tertiary']>;
  };
}

export interface ComponentsImage extends Struct.ComponentSchema {
  collectionName: 'components_components_images';
  info: {
    displayName: 'image';
  };
  attributes: {
    image: Schema.Attribute.Media<'images' | 'videos'>;
  };
}

export interface ComponentsInput extends Struct.ComponentSchema {
  collectionName: 'components_components_inputs';
  info: {
    description: '';
    displayName: 'input';
  };
  attributes: {
    buttonInInput: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    buttonText: Schema.Attribute.String;
    label: Schema.Attribute.String;
    placeholder: Schema.Attribute.String;
  };
}

export interface ComponentsLink extends Struct.ComponentSchema {
  collectionName: 'components_components_links';
  info: {
    description: '';
    displayName: 'Link';
    icon: 'apps';
  };
  attributes: {
    openNewPage: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    path: Schema.Attribute.String;
    show: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    title: Schema.Attribute.String;
  };
}

export interface ComponentsNavigation extends Struct.ComponentSchema {
  collectionName: 'components_components_navigations';
  info: {
    description: '';
    displayName: 'navigation';
  };
  attributes: {
    logo: Schema.Attribute.Component<'components.image', false>;
    navigation_link: Schema.Attribute.Component<'components.link', true>;
    outline: Schema.Attribute.Enumeration<['Left', 'Center', 'Right']>;
    sticky: Schema.Attribute.Boolean;
  };
}

export interface LayoutCard extends Struct.ComponentSchema {
  collectionName: 'components_layout_cards';
  info: {
    description: '';
    displayName: 'Card';
  };
  attributes: {
    button: Schema.Attribute.Component<'components.button', false>;
    Date: Schema.Attribute.Date;
    End: Schema.Attribute.Time;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Location: Schema.Attribute.String;
    Start: Schema.Attribute.Time;
    Tag: Schema.Attribute.String;
    Title: Schema.Attribute.String;
    Url: Schema.Attribute.String;
  };
}

export interface LayoutFaq extends Struct.ComponentSchema {
  collectionName: 'components_layout_faqs';
  info: {
    displayName: 'Faq';
  };
  attributes: {
    Answer: Schema.Attribute.Text;
    IsOpen: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    Title: Schema.Attribute.String;
  };
}

export interface LayoutNavigation extends Struct.ComponentSchema {
  collectionName: 'components_layout_navigations';
  info: {
    description: '';
    displayName: 'header';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    navigation_link: Schema.Attribute.Component<'components.link', true>;
    outline: Schema.Attribute.Enumeration<['left', 'right', 'center']>;
    sticky: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface SectionFeatured extends Struct.ComponentSchema {
  collectionName: 'components_section_featureds';
  info: {
    displayName: 'Featured';
  };
  attributes: {
    Cta: Schema.Attribute.Component<'components.cta', false>;
    Description: Schema.Attribute.Text;
    Image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    Title: Schema.Attribute.String;
  };
}

export interface SectionMultipleProgramsSection extends Struct.ComponentSchema {
  collectionName: 'components_section_multiple_programs_sections';
  info: {
    description: '';
    displayName: 'multipleItemsSection';
  };
  attributes: {
    content: Schema.Attribute.Text;
    CTA: Schema.Attribute.Component<'components.cta', false>;
    news_detail: Schema.Attribute.Relation<
      'oneToOne',
      'api::news-item.news-item'
    >;
    program_detail: Schema.Attribute.Relation<
      'oneToOne',
      'api::program.program'
    >;
    title: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<['carousel', 'horizontal', 'vertical']> &
      Schema.Attribute.DefaultTo<'carousel'>;
  };
}

export interface SectionNewsletter extends Struct.ComponentSchema {
  collectionName: 'components_section_newsletters';
  info: {
    description: '';
    displayName: 'newsletter';
  };
  attributes: {
    buttonInInput: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    content: Schema.Attribute.Text;
    newsletter_cta: Schema.Attribute.Component<'components.cta', false>;
    title: Schema.Attribute.String;
  };
}

export interface SectionOneItemSection extends Struct.ComponentSchema {
  collectionName: 'components_section_one_item_sections';
  info: {
    description: '';
    displayName: 'OneItemSection';
  };
  attributes: {
    CTA: Schema.Attribute.Component<'components.cta', false>;
    news_image: Schema.Attribute.Relation<
      'oneToOne',
      'api::news-item.news-item'
    >;
    program_image: Schema.Attribute.Relation<
      'oneToOne',
      'api::program.program'
    >;
    type: Schema.Attribute.Enumeration<['image_right', 'image_left']>;
  };
}

export interface SectionTextSection extends Struct.ComponentSchema {
  collectionName: 'components_section_text_sections';
  info: {
    displayName: 'textSection';
  };
  attributes: {
    content: Schema.Attribute.Text;
    outline: Schema.Attribute.Component<'style.outline', false>;
    title: Schema.Attribute.String;
  };
}

export interface StyleOutline extends Struct.ComponentSchema {
  collectionName: 'components_style_outlines';
  info: {
    description: '';
    displayName: 'outline';
  };
  attributes: {
    section_outline: Schema.Attribute.Enumeration<['left', 'right', 'center']> &
      Schema.Attribute.DefaultTo<'left'>;
  };
}

export interface TextDescription extends Struct.ComponentSchema {
  collectionName: 'components_text_descriptions';
  info: {
    description: '';
    displayName: 'description';
  };
  attributes: {
    componentName: Schema.Attribute.String;
    description: Schema.Attribute.Text;
  };
}

export interface TextHeading extends Struct.ComponentSchema {
  collectionName: 'components_text_headings';
  info: {
    description: '';
    displayName: 'heading';
  };
  attributes: {
    componentName: Schema.Attribute.String;
    heading: Schema.Attribute.String;
  };
}

export interface TextHeadingLocationLine extends Struct.ComponentSchema {
  collectionName: 'components_text_heading_location_lines';
  info: {
    description: '';
    displayName: 'HeadingLocationLine';
  };
  attributes: {
    componentName: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface TextSecondLineHeading extends Struct.ComponentSchema {
  collectionName: 'components_text_second_line_headings';
  info: {
    description: '';
    displayName: 'secondLineHeading';
  };
  attributes: {
    componentName: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'components.button': ComponentsButton;
      'components.cta': ComponentsCta;
      'components.image': ComponentsImage;
      'components.input': ComponentsInput;
      'components.link': ComponentsLink;
      'components.navigation': ComponentsNavigation;
      'layout.card': LayoutCard;
      'layout.faq': LayoutFaq;
      'layout.navigation': LayoutNavigation;
      'section.featured': SectionFeatured;
      'section.multiple-programs-section': SectionMultipleProgramsSection;
      'section.newsletter': SectionNewsletter;
      'section.one-item-section': SectionOneItemSection;
      'section.text-section': SectionTextSection;
      'style.outline': StyleOutline;
      'text.description': TextDescription;
      'text.heading': TextHeading;
      'text.heading-location-line': TextHeadingLocationLine;
      'text.second-line-heading': TextSecondLineHeading;
    }
  }
}
