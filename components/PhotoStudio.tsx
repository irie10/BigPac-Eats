import React, { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useTranslation } from '../contexts/TranslationContext';
import { MenuItem } from '../App';
import { blobToBase64, processImageWithAI } from '../services/imageService';
import { MagicWandIcon, CameraIcon, ArrowPathIcon, XMarkIcon, CheckCircleIcon, PhotoIcon } from './Icons';

interface PhotoStudioProps {
  onBackToMenu: () => void;
  currentMenuItems: MenuItem[];
  onUpdateMenuItemImage: (itemId: string, newImageUrl: string) => void;
}

type PhotoStudioViewMode = 'aiProcessing' | 'menuPhotos';

const PhotoStudio: React.FC<PhotoStudioProps> = ({ onBackToMenu, currentMenuItems, onUpdateMenuItemImage }) => {
  const { t } = useTranslation();
  const [viewMode, setViewMode] = useState<PhotoStudioViewMode>('aiProcessing'); // Default to AI processing

  // States for AI Image Processing
  const [imagePrompt, setImagePrompt] = useState(''); // For generating new images
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [generatedImageTextResponse, setGeneratedImageTextResponse] = useState<string | null>(null);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);
  const [imageGenError, setImageGenError] = useState<string | null>(null);
  const [uploadedImageFile, setUploadedImageFile] = useState<File | null>(null); // For uploaded file
  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(null); // For displaying preview (from file or menu item)
  const [imageEditPrompt, setImageEditPrompt] = useState<string>(''); // For editing uploaded image
  const [selectedMenuItemIdToApply, setSelectedMenuItemIdToApply] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null); // For general AI upload
  const menuFileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({}); // For menu item specific uploads

  // Reset states when switching view modes
  useEffect(() => {
    // Clear AI processing states when switching to menu photos
    if (viewMode === 'menuPhotos') {
      setImagePrompt('');
      setImageEditPrompt('');
      setUploadedImageFile(null);
      setUploadedImagePreview(null);
      setGeneratedImageUrl(null);
      setGeneratedImageTextResponse(null);
      setImageGenError(null);
      setSelectedMenuItemIdToApply(null);
    }
  }, [viewMode]);

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files && files[0]) {
      handleImageUpload(files[0]);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      handleImageUpload(event.target.files[0]);
    }
  };

  const handleImageUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setImageGenError(t('onlyImageFilesAllowed'));
      return;
    }
    setUploadedImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setUploadedImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
    setImageGenError(null);
    setGeneratedImageUrl(null);
    setGeneratedImageTextResponse(null);
    setImageEditPrompt(''); // Clear edit prompt on new upload
    setImagePrompt(''); // Clear generate prompt on new upload
    setSelectedMenuItemIdToApply(null); // Clear selected menu item
  };

  const removeUploadedImage = () => {
    setUploadedImageFile(null);
    setUploadedImagePreview(null);
    setImageEditPrompt('');
    setImagePrompt('');
    setImageGenError(null);
    setGeneratedImageUrl(null);
    setGeneratedImageTextResponse(null);
    setSelectedMenuItemIdToApply(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = ''; // Clear file input value
    }
  };

  const handleGenerateImage = useCallback(async () => {
    const promptToSend = uploadedImagePreview ? imageEditPrompt.trim() : imagePrompt.trim();

    if (!promptToSend && !uploadedImagePreview) {
      setImageGenError(t('describeYourImageDetailed'));
      return;
    }
    if (uploadedImagePreview && !promptToSend) {
      setImageGenError(t('imageEditPromptRequired'));
      return;
    }

    setIsGeneratingImage(true);
    setGeneratedImageUrl(null);
    setGeneratedImageTextResponse(null);
    setImageGenError(null);

    try {
      let base64Data: string | undefined;
      let mimeType: string | undefined;

      if (uploadedImageFile) {
        base64Data = await blobToBase64(uploadedImageFile);
        mimeType = uploadedImageFile.type;
      } else if (uploadedImagePreview && uploadedImagePreview.startsWith('data:')) {
        // This case handles images pre-loaded from menu items for 'Magic Fix'
        base64Data = uploadedImagePreview.split(',')[1];
        mimeType = uploadedImagePreview.split(';')[0].split(':')[1];
      } else {
        // If no image is uploaded/preloaded, but prompt is for generation
        // For image generation without an initial image, mimeType and base64Data are not needed
        base64Data = ''; // Or handle this as a purely text-to-image request without inlineData
        mimeType = 'image/png'; // Default if not editing
      }

      const result = await processImageWithAI(
        base64Data || '', // Pass base64Data only if an image is present
        mimeType || 'image/png', // Default MIME type for generated images
        promptToSend
      );

      if (result) {
        setGeneratedImageUrl(result.imageUrl);
        setGeneratedImageTextResponse(result.textResponse);
      } else {
        setImageGenError(t('couldNotGenerateImage'));
      }
    } catch (error: any) {
      console.error('Image generation/processing failed:', error);
      setImageGenError(error.message || t('failedToGenerateImageDefault'));
    } finally {
      setIsGeneratingImage(false);
    }
  }, [imagePrompt, uploadedImageFile, uploadedImagePreview, imageEditPrompt, t]);

  const handleMenuPhotoUpload = useCallback(async (event: React.ChangeEvent<HTMLInputElement>, itemId: string) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      if (!file.type.startsWith('image/')) {
        alert(t('onlyImageFilesAllowed'));
        return;
      }
      try {
        const dataUrl = (await new Promise((resolve) => {
           const reader = new FileReader();
           reader.onloadend = () => resolve(reader.result as string);
           reader.readAsDataURL(file);
        })) as string;
        onUpdateMenuItemImage(itemId, dataUrl);
        alert(t('menuItemImageUpdated'));
      } catch (error) {
        console.error('Error updating menu item image:', error);
        alert(t('menuItemImageUploadError'));
      }
    }
  }, [onUpdateMenuItemImage, t]);

  const handleMagicFix = useCallback((item: MenuItem) => {
    setViewMode('aiProcessing');
    setUploadedImageFile(null); // Not a native file object but a URL
    setUploadedImagePreview(item.imageUrl);
    setImageEditPrompt(t('magicFixInstruction'));
    setSelectedMenuItemIdToApply(item.id);
    setImageGenError(null);
    setGeneratedImageUrl(null);
    setGeneratedImageTextResponse(null);
    
    // Use an immediate alert or a toast notification for better UX
    setTimeout(() => {
        alert(t('magicFixPreloaded', { itemName: item.name }));
    }, 100); // Small delay to ensure state update might be perceived by user
    
  }, [t]);

  const handleApplyGeneratedImageToMenuItem = useCallback(() => {
    if (generatedImageUrl && selectedMenuItemIdToApply) {
      onUpdateMenuItemImage(selectedMenuItemIdToApply, generatedImageUrl);
      alert(t('menuItemImageUpdated'));
    } else {
      alert(t('generateImageAndSelectItemFirst'));
    }
  }, [generatedImageUrl, selectedMenuItemIdToApply, onUpdateMenuItemImage, t]);

  const renderAIImageProcessing = () => (
    <div className="flex flex-col gap-6">
      <p className="text-gray-300">
        {t('aiImageProcessingIntro')}
      </p>

      {/* Image Upload/Preview Area */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-inner">
        <h4 className="text-xl font-bold text-[#FACC15] mb-4 flex items-center gap-2">
            <CameraIcon className="w-6 h-6" /> {uploadedImagePreview ? t('uploadedImagePreview') : t('uploadOrGenerate')}
        </h4>
        {uploadedImagePreview ? (
          <div className="relative w-full h-64 border border-gray-600 rounded-lg overflow-hidden flex items-center justify-center bg-gray-900 mb-4">
            <img src={uploadedImagePreview} alt={t('targetForEditing')} className="max-w-full max-h-full object-contain" />
            <button
              onClick={removeUploadedImage}
              className="absolute top-3 right-3 bg-black bg-opacity-60 text-white rounded-full p-2 hover:bg-opacity-80 transition-opacity"
              aria-label={t('removeImage')}
            >
              <XMarkIcon className="w-6 h-6" />
            </button>
          </div>
        ) : (
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center text-gray-400 cursor-pointer hover:border-[#FACC15] hover:text-[#FACC15] transition-colors mb-4"
            aria-label={t('imageUploadArea')}
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click(); }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="image-upload-input"
              ref={fileInputRef}
            />
            <label htmlFor="image-upload-input" className="cursor-pointer block">
              <CameraIcon className="w-12 h-12 mx-auto mb-3" />
              <p className="font-semibold text-lg">{t('dragAndDrop')}</p>
              <p className="text-sm mt-1">{t('orClickToBrowse')}</p>
            </label>
          </div>
        )}
      </div>

      {/* AI Prompt Input */}
      <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-inner">
        <h4 className="text-xl font-bold text-[#FACC15] mb-4 flex items-center gap-2">
            <MagicWandIcon className="w-6 h-6" /> {t('aiInstructions')}
        </h4>
        <label htmlFor="ai-prompt-textarea" className="sr-only">
          {uploadedImagePreview ? t('imageEditPromptLabel') : t('imageGenPromptLabel')}
        </label>
        <textarea
          id="ai-prompt-textarea"
          value={uploadedImagePreview ? imageEditPrompt : imagePrompt}
          onChange={(e) => uploadedImagePreview ? setImageEditPrompt(e.target.value) : setImagePrompt(e.target.value)}
          placeholder={uploadedImagePreview ? t('imageEditPromptDetailed') : t('describeYourImageDetailed')}
          rows={uploadedImagePreview ? 4 : 5}
          className="w-full p-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15] resize-y"
          aria-label={uploadedImagePreview ? t('imageEditPromptLabel') : t('imageGenPromptLabel')}
          disabled={isGeneratingImage}
        />
        <button
          onClick={handleGenerateImage}
          disabled={isGeneratingImage || (!uploadedImagePreview && !imagePrompt.trim()) || (uploadedImagePreview && !imageEditPrompt.trim())}
          className="w-full bg-[#EF4444] text-white p-4 rounded-xl font-black text-lg uppercase mt-6 hover:bg-red-600 transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
          aria-label={isGeneratingImage ? t('processingImage') : (uploadedImagePreview ? t('editImageAi') : t('generateImage'))}
        >
          {isGeneratingImage ? (
            <>
              <ArrowPathIcon className="w-6 h-6 animate-spin" /> {t('processingImage')}
            </>
          ) : (
            <>
              <MagicWandIcon className="w-7 h-7" /> {uploadedImagePreview ? t('editImageAi') : t('generateImage')}
            </>
          )}
        </button>
      </div>

      {/* Error Display */}
      {imageGenError && (
        <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg flex items-center gap-3 mt-4" role="alert">
          <XMarkIcon className="w-6 h-6 flex-shrink-0" />
          <p className="text-sm font-medium">{imageGenError}</p>
        </div>
      )}

      {/* Generated Image Display & Apply to Menu */}
      {generatedImageUrl && (
        <div className="mt-8 p-6 bg-gray-800 rounded-xl border border-gray-700 shadow-lg">
          <h5 className="text-xl font-bold text-[#FACC15] mb-4 flex items-center gap-2">
              <PhotoIcon className="w-6 h-6" /> {t('generatedImage')}
          </h5>
          <img src={generatedImageUrl} alt={t('generatedOrEdited')} className="w-full h-auto max-h-96 object-contain rounded-lg bg-gray-900 p-2 border border-gray-700" />
          {generatedImageTextResponse && (
            <p className="text-gray-300 mt-4 text-sm italic">{generatedImageTextResponse}</p>
          )}

          <div className="mt-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
            <h6 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-green-400" /> {t('applyToMenuItem')}
            </h6>
            <label htmlFor="menu-item-select" className="sr-only">{t('selectMenuItem')}</label>
            <select
              id="menu-item-select"
              value={selectedMenuItemIdToApply || ''}
              onChange={(e) => setSelectedMenuItemIdToApply(e.target.value)}
              className="w-full bg-gray-700 text-white p-3 rounded-lg border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FACC15] mb-4"
              aria-label={t('selectMenuItemPlaceholder')}
            >
              <option value="" disabled>{t('selectMenuItemPlaceholder')}</option>
              {currentMenuItems.map((item) => (
                <option key={item.id} value={item.id}>{item.name}</option>
              ))}
            </select>
            <button
              onClick={handleApplyGeneratedImageToMenuItem}
              disabled={!selectedMenuItemIdToApply}
              className="w-full bg-green-600 text-white p-4 rounded-xl font-black text-lg uppercase hover:bg-green-700 transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label={t('applyToSelectedItem')}
            >
              <CheckCircleIcon className="w-6 h-6" /> {t('applyToSelectedItem')}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  const renderMenuPhotoManagement = () => (
    <div>
      <h3 className="text-2xl font-bold text-[#FACC15] mb-4 border-b border-gray-600 pb-2">
        {t('menuPhotoManagement')}
      </h3>
      <p className="text-gray-300 mb-6">{t('manageYourCurrentMenuPhotos')}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentMenuItems.length === 0 ? (
            <p className="text-gray-500 italic col-span-full text-center py-8">{t('noMenuItemsAvailable')}</p>
        ) : (
            currentMenuItems.map((item) => (
            <div key={item.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-md flex flex-col border border-gray-700">
                <img src={item.imageUrl} alt={item.name} className="w-full h-48 object-cover object-center" loading="lazy" />
                <div className="p-4 flex-grow flex flex-col gap-2">
                <h4 className="text-xl font-bold text-gray-50">{item.name}</h4>
                <p className="text-gray-400 text-sm mb-2">${item.price.toFixed(2)}</p>
                
                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleMenuPhotoUpload(e, item.id)}
                    className="hidden"
                    id={`menu-image-upload-${item.id}`}
                    ref={el => { menuFileInputRefs.current[item.id] = el; }}
                />
                
                <div className="grid grid-cols-1 gap-2 mt-auto">
                    <button
                    onClick={() => menuFileInputRefs.current[item.id]?.click()}
                    className="bg-gray-700 text-white px-4 py-2 rounded-full font-semibold hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
                    aria-label={t('uploadNewPhoto')}
                    >
                    <CameraIcon className="w-5 h-5" /> {t('uploadNewPhoto')}
                    </button>
                    <button
                    onClick={() => handleMagicFix(item)}
                    className="bg-[#FACC15] text-gray-900 px-4 py-2 rounded-full font-bold hover:bg-[#EAC000] transition-colors flex items-center justify-center gap-2"
                    aria-label={t('magicAiFix')}
                    >
                    <MagicWandIcon className="w-5 h-5" /> {t('magicAiFix')}
                    </button>
                </div>
                </div>
            </div>
            ))
        )}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center py-8">
      <div className="bg-[#1F2937] p-8 rounded-xl shadow-lg w-full max-w-4xl border border-gray-700">
        <h2 className="text-4xl font-extrabold text-[#EF4444] mb-6 border-b-2 border-[#FACC15] pb-3">
          {t('photoStudio')}
        </h2>

        <div className="flex justify-center mb-6 gap-4" role="tablist">
          <button
            role="tab"
            aria-selected={viewMode === 'aiProcessing'}
            onClick={() => setViewMode('aiProcessing')}
            className={`px-6 py-2 rounded-full font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#FACC15]
              ${viewMode === 'aiProcessing'
                ? 'bg-[#EF4444] text-white'
                : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}
            `}
          >
            {t('aiImageProcessing')}
          </button>
          <button
            role="tab"
            aria-selected={viewMode === 'menuPhotos'}
            onClick={() => setViewMode('menuPhotos')}
            className={`px-6 py-2 rounded-full font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#FACC15]
              ${viewMode === 'menuPhotos'
                ? 'bg-[#EF4444] text-white'
                : 'bg-gray-700 text-gray-200 hover:bg-gray-600'}
            `}
          >
            {t('menuPhotoManagement')}
          </button>
        </div>

        {viewMode === 'aiProcessing' ? renderAIImageProcessing() : renderMenuPhotoManagement()}

        <button
          onClick={onBackToMenu}
          className="block w-full text-gray-400 hover:text-[#FACC15] mt-8 text-center font-semibold rounded-full py-2"
        >
          &larr; {t('backToMenu')}
        </button>
      </div>
    </div>
  );
};

export default PhotoStudio;