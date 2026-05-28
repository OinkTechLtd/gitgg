import { useState } from 'react';

export default function TermsModal({ onAccept }) {
  const [checked, setChecked] = useState(false);

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Добро пожаловать в GitGG!</h2>
        
        <div className="modal-content">
          <p>
            Прежде чем начать использовать наш сервис, пожалуйста, ознакомьтесь с условиями использования и политикой конфиденциальности.
          </p>

          <h3 style={{ marginTop: '25px', marginBottom: '15px' }}>Условия использования</h3>
          <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
            <li>Вы должны быть владельцем или иметь права на контент, который размещаете</li>
            <li>Запрещено размещать вредоносный код, вирусы или любой опасный контент</li>
            <li>Запрещено нарушать авторские права третьих лиц</li>
            <li>Сервис предоставляется "как есть" без каких-либо гарантий</li>
            <li>Мы оставляем за собой право блокировать доступ при нарушении условий</li>
            <li>Вы несете полную ответственность за размещаемый контент</li>
          </ul>

          <h3 style={{ marginTop: '25px', marginBottom: '15px' }}>Политика конфиденциальности</h3>
          <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
            <li>Мы не собираем персональные данные без вашего согласия</li>
            <li>Ссылки на репозитории хранятся для предоставления сервиса</li>
            <li>Мы не передаем данные третьим лицам</li>
            <li>Используем cookies только для работы функционала сайта</li>
            <li>Вы можете запросить удаление ваших данных в любое время</li>
            <li>Данные о созданных ссылках хранятся в течение 90 дней</li>
          </ul>

          <p style={{ marginTop: '25px', fontWeight: '600' }}>
            Используя GitGG, вы соглашаетесь с тем, что:
          </p>
          <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
            <li>Вам исполнилось 18 лет или вы используете сервис с согласия родителей</li>
            <li>Вы понимаете риски публикации кода в открытом доступе</li>
            <li>Вы не будете использовать сервис для незаконной деятельности</li>
          </ul>
        </div>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
          />
          <span>Я прочитал и принимаю Условия использования и Политику конфиденциальности</span>
        </label>

        <div className="modal-buttons">
          <button
            className="btn btn-secondary"
            onClick={() => {}}
            style={{ opacity: 0.5, cursor: 'not-allowed' }}
          >
            Отклонить
          </button>
          <button
            className="btn"
            onClick={onAccept}
            disabled={!checked}
            style={{ opacity: checked ? 1 : 0.5, cursor: checked ? 'pointer' : 'not-allowed' }}
          >
            Принять и продолжить
          </button>
        </div>
      </div>
    </div>
  );
}
