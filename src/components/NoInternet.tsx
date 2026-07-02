import React from 'react';
import './no-internet.css';

export const NoInternet = () => {
  return (
    <div className="no-internet-wrapper">
      <div className="no-internet-main_wrapper">
        <div className="no-internet-main">
          <div className="no-internet-antenna">
            <div className="no-internet-antenna_shadow" />
            <div className="no-internet-a1" />
            <div className="no-internet-a1d" />
            <div className="no-internet-a2" />
            <div className="no-internet-a2d" />
            <div className="no-internet-a_base" />
          </div>
          <div className="no-internet-tv">
            <div className="no-internet-cruve">
              <svg className="no-internet-curve_svg" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 189.929 189.929" xmlSpace="preserve">
                <path d="M70.343,70.343c-30.554,30.553-44.806,72.7-39.102,115.635l-29.738,3.951C-5.442,137.659,11.917,86.34,49.129,49.13
        C86.34,11.918,137.664-5.445,189.928,1.502l-3.95,29.738C143.041,25.54,100.895,39.789,70.343,70.343z" />
              </svg>
            </div>
            <div className="no-internet-display_div">
              <div className="no-internet-screen_out">
                <div className="no-internet-screen_out1">
                  <div className="no-internet-screen">
                    <span className="no-internet-notfound_text"> NO INTERNET</span>
                  </div>
                  <div className="no-internet-screenM">
                    <span className="no-internet-notfound_text"> NO INTERNET</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="no-internet-lines">
              <div className="no-internet-line1" />
              <div className="no-internet-line2" />
              <div className="no-internet-line3" />
            </div>
            <div className="no-internet-buttons_div">
              <div className="no-internet-b1"><div /></div>
              <div className="no-internet-b2" />
              <div className="no-internet-speakers">
                <div className="no-internet-g1">
                  <div className="no-internet-g11" />
                  <div className="no-internet-g12" />
                  <div className="no-internet-g13" />
                </div>
                <div className="no-internet-g" />
                <div className="no-internet-g" />
              </div>
            </div>
          </div>
          <div className="no-internet-bottom">
            <div className="no-internet-base1" />
            <div className="no-internet-base2" />
            <div className="no-internet-base3" />
          </div>
        </div>
        <div className="no-internet-text_404">
          <div className="no-internet-text_4041">O</div>
          <div className="no-internet-text_4042">F</div>
          <div className="no-internet-text_4043">F</div>
        </div>
      </div>
    </div>
  );
}

export default NoInternet;
