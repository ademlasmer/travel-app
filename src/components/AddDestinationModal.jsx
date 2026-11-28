import { useState } from 'react';
import { Modal, Form, Button, Row, Col } from 'react-bootstrap';
import ReactStars from 'react-rating-stars-component';
import './AddDestinationModal.css';

const EMPTY_FORM = {
  title: '',
  location: '',
  description: '',
  price: '',
  duration: '',
  rating: 0,
  image: '',
};

export default function AddDestinationModal({ show, onHide, onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleRating = (val) => {
    setForm((prev) => ({ ...prev, rating: val }));
    if (errors.rating) setErrors((prev) => ({ ...prev, rating: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Le titre est requis.';
    if (!form.location.trim()) errs.location = 'La localisation est requise.';
    if (!form.description.trim()) errs.description = 'La description est requise.';
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0)
      errs.price = 'Prix invalide.';
    if (!form.duration || isNaN(form.duration) || Number(form.duration) <= 0)
      errs.duration = 'Durée invalide.';
    if (form.rating === 0) errs.rating = 'Veuillez donner une note.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onAdd({
      ...form,
      price: Number(form.price),
      duration: Number(form.duration),
      image: form.image.trim() ||
        'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80',
    });
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const handleClose = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered className="add-modal">
      <Modal.Header closeButton className="modal-header-custom">
        <Modal.Title className="modal-title-custom">
          🌍 Ajouter une destination
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="modal-body-custom">
        <Form onSubmit={handleSubmit} noValidate>
          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label className="form-label-custom">Titre *</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="ex: Paris, France"
                  isInvalid={!!errors.title}
                  className="input-custom"
                />
                <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="form-label-custom">Localisation *</Form.Label>
                <Form.Control
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="ex: France"
                  isInvalid={!!errors.location}
                  className="input-custom"
                />
                <Form.Control.Feedback type="invalid">{errors.location}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label className="form-label-custom">Description *</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Décrivez la destination..."
              isInvalid={!!errors.description}
              className="input-custom"
            />
            <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
          </Form.Group>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label className="form-label-custom">Prix ($/nuit) *</Form.Label>
                <Form.Control
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="ex: 1299"
                  min="1"
                  isInvalid={!!errors.price}
                  className="input-custom"
                />
                <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label className="form-label-custom">Durée (jours) *</Form.Label>
                <Form.Control
                  type="number"
                  name="duration"
                  value={form.duration}
                  onChange={handleChange}
                  placeholder="ex: 7"
                  min="1"
                  isInvalid={!!errors.duration}
                  className="input-custom"
                />
                <Form.Control.Feedback type="invalid">{errors.duration}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label className="form-label-custom">URL de l'image (optionnel)</Form.Label>
            <Form.Control
              type="url"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://..."
              className="input-custom"
            />
            <Form.Text className="text-muted" style={{ fontSize: '0.78rem' }}>
              Laissez vide pour utiliser une image par défaut.
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className="form-label-custom">Rating *</Form.Label>
            <div className="stars-wrap">
              <ReactStars
                count={5}
                value={form.rating}
                onChange={handleRating}
                size={30}
                activeColor="#f6ad55"
                color="#e2e8f0"
              />
            </div>
            {errors.rating && <div className="rating-error">{errors.rating}</div>}
          </Form.Group>

          <div className="modal-actions">
            <Button variant="outline-secondary" onClick={handleClose} className="btn-cancel">
              Annuler
            </Button>
            <Button type="submit" className="btn-submit">
              ✈️ Ajouter la destination
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
